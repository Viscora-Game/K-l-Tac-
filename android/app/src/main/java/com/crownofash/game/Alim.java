package com.crownofash.game;

import android.app.Activity;
import android.util.Base64;
import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClient.BillingResponseCode;
import com.android.billingclient.api.BillingClient.ProductType;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.ConsumeParams;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.ProductDetails.OneTimePurchaseOfferDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryPurchasesParams;
import java.nio.charset.StandardCharsets;
import java.security.KeyFactory;
import java.security.Signature;
import java.security.spec.X509EncodedKeySpec;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/** Google Play ödemesi. Neyin ne verdiğini oyun bilir (js/core/iap.js); burası yalnız fiyatı sorar, ödeme penceresini açar, alınanları listeler ve teslim edildiğini bildirir. */
final class Alim {
  private final Activity a;
  private final Hesap.Cevap cevap;
  private final BillingClient magaza;
  private final Map<String, ProductDetails> urunler = new HashMap<>(); // yalnız ana iş parçacığında
  private final List<Runnable[]> bekleyen = new ArrayList<>(); // bağlantı kurulurken gelen işler: { bağlanınca, bağlanamayınca }
  private boolean baglaniyor, istendi; // istendi: ödeme penceresini oyun açtı, sonucunu bekliyor

  Alim(Activity a, Hesap.Cevap cevap) {
    this.a = a; this.cevap = cevap;
    magaza = BillingClient.newBuilder(a.getApplicationContext()).setListener((r, l) -> a.runOnUiThread(() -> sonuc(r, l)))
        .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build()).enableAutoServiceReconnection().build();
  }

  private void bagli(Runnable is, Runnable olmadi) {
    if (magaza.isReady()) { is.run(); return; }
    bekleyen.add(new Runnable[] {is, olmadi});
    if (baglaniyor) return;
    baglaniyor = true;
    magaza.startConnection(new BillingClientStateListener() {
      @Override public void onBillingSetupFinished(BillingResult r) { a.runOnUiThread(() -> bosalt(oldu(r))); }
      @Override public void onBillingServiceDisconnected() { a.runOnUiThread(() -> bosalt(false)); }
    });
  }
  private void bosalt(boolean oldu) {
    baglaniyor = false;
    List<Runnable[]> isler = new ArrayList<>(bekleyen);
    bekleyen.clear();
    for (Runnable[] i : isler) i[oldu ? 0 : 1].run();
  }
  private static boolean oldu(BillingResult r) { return r.getResponseCode() == BillingResponseCode.OK; }
  private void ver(String is, boolean oldu, String veri) { cevap.ver(is, oldu, veri, ""); }

  /** Ürünlerin fiyatı, oyuncunun ülkesine göre: { ürün: "₺39,99" }. O ülkede satılmayan ürün gelmez. */
  void urunler(String json) {
    List<QueryProductDetailsParams.Product> l = new ArrayList<>();
    try { JSONArray j = new JSONArray(json); for (int i = 0; i < j.length(); i++) l.add(QueryProductDetailsParams.Product.newBuilder().setProductId(j.getString(i)).setProductType(ProductType.INAPP).build()); } catch (JSONException e) { /* aşağıda söylenir */ }
    if (l.isEmpty()) { ver("alimUrunler", false, "yok"); return; }
    bagli(() -> magaza.queryProductDetailsAsync(QueryProductDetailsParams.newBuilder().setProductList(l).build(), (r, s) -> a.runOnUiThread(() -> {
      JSONObject o = new JSONObject();
      if (oldu(r)) for (ProductDetails d : s.getProductDetailsList()) {
        OneTimePurchaseOfferDetails t = teklif(d);
        if (t == null) continue;
        urunler.put(d.getProductId(), d);
        try { o.put(d.getProductId(), t.getFormattedPrice()); } catch (JSONException e) { /* olmaz */ }
      }
      ver("alimUrunler", oldu(r), o.toString());
    })), () -> ver("alimUrunler", false, "ag"));
  }
  private static OneTimePurchaseOfferDetails teklif(ProductDetails d) {
    List<OneTimePurchaseOfferDetails> l = d.getOneTimePurchaseOfferDetailsList();
    return l == null || l.isEmpty() ? d.getOneTimePurchaseOfferDetails() : l.get(0);
  }

  /** Ödeme penceresini açar. Cevap: tamam, iptal, bekliyor, hata. */
  void yap(String urun) {
    ProductDetails d = urunler.get(urun);
    if (d == null || istendi) { ver("alimYap", false, "hata"); return; }
    bagli(() -> {
      BillingFlowParams.ProductDetailsParams.Builder p = BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(d);
      OneTimePurchaseOfferDetails t = teklif(d);
      if (t != null && t.getOfferToken() != null && !t.getOfferToken().isEmpty()) p.setOfferToken(t.getOfferToken());
      istendi = true;
      BillingResult r = magaza.launchBillingFlow(a, BillingFlowParams.newBuilder().setProductDetailsParamsList(Collections.singletonList(p.build())).build());
      if (!oldu(r)) sonuc(r, null);
    }, () -> ver("alimYap", false, "hata"));
  }
  private void sonuc(BillingResult r, List<Purchase> l) {
    if (!istendi) { ver("alimGeldi", true, ""); return; } // geç onaylanan ödeme: oyun listeyi yeniden sorar
    istendi = false;
    int k = r.getResponseCode();
    boolean bekliyor = k == BillingResponseCode.OK && l != null && !l.isEmpty();
    if (bekliyor) for (Purchase p : l) if (p.getPurchaseState() != Purchase.PurchaseState.PENDING) bekliyor = false;
    // Zaten alınmış ürün hata değildir: oyun listeyi sorunca işler
    if (k == BillingResponseCode.OK || k == BillingResponseCode.ITEM_ALREADY_OWNED) ver("alimYap", !bekliyor, bekliyor ? "bekliyor" : "tamam");
    else ver("alimYap", false, k == BillingResponseCode.USER_CANCELED ? "iptal" : "hata");
  }

  /** Google hesabındaki, henüz tüketilmemiş satın almalar: [{ sku, jeton, tamam, islendi }]. */
  void liste() {
    bagli(() -> magaza.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(ProductType.INAPP).build(), (r, l) -> {
      JSONArray j = new JSONArray();
      if (oldu(r)) for (Purchase p : l) if (gercek(p)) for (String urun : p.getProducts()) {
        try { j.put(new JSONObject().put("sku", urun).put("jeton", p.getPurchaseToken()).put("tamam", p.getPurchaseState() == Purchase.PurchaseState.PURCHASED).put("islendi", p.isAcknowledged())); } catch (JSONException e) { /* olmaz */ }
      }
      ver("alimListe", oldu(r), j.toString());
    }), () -> ver("alimListe", false, "ag"));
  }

  /** Teslim edildi: elmas tüketilir ve yeniden alınabilir, kalıcı ürün onaylanır. Üç gün içinde bildirilmeyen ödemeyi Google iade eder. */
  void bitir(String jeton, boolean tuket) {
    bagli(() -> {
      if (tuket) magaza.consumeAsync(ConsumeParams.newBuilder().setPurchaseToken(jeton).build(), (r, t) -> ver("alimBitir", oldu(r), ""));
      else magaza.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(jeton).build(), r -> ver("alimBitir", oldu(r), ""));
    }, () -> ver("alimBitir", false, "ag"));
  }

  // Satın almanın Google imzası, Play Console'daki herkese açık lisans anahtarıyla denetlenir (build.gradle, alimAnahtar)
  private boolean gercek(Purchase p) {
    String anahtar = a.getString(R.string.alim_anahtar);
    if (anahtar.isEmpty()) return true;
    try {
      Signature s = Signature.getInstance("SHA1withRSA");
      s.initVerify(KeyFactory.getInstance("RSA").generatePublic(new X509EncodedKeySpec(Base64.decode(anahtar, Base64.DEFAULT))));
      s.update(p.getOriginalJson().getBytes(StandardCharsets.UTF_8));
      return s.verify(Base64.decode(p.getSignature(), Base64.DEFAULT));
    } catch (Exception e) { return false; }
  }

  void kapat() { magaza.endConnection(); }
}
