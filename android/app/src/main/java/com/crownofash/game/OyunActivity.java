package com.crownofash.game;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;
import java.io.File;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import org.json.JSONObject;

/** Oyunu sitedeki adresten uygulamanın kendi ekranında açar. Çubukları kendimiz gizleriz, araya tarayıcı girmez. */
public class OyunActivity extends Activity {
  private static final int SEC = 1, KAYDET = 2;
  private FrameLayout kutu;
  private WebView web;
  private View hata; // internetsiz ilk açılış ekranı
  private int tekrar; // hata ekranından önce sessizce yapılan denemeler
  private ValueCallback<Uri[]> secim;
  private String yedek;
  private Hesap hesap;
  private Olcum olcum;
  private Reklam reklam;
  private Alim alim;
  private Degerlendirme degerlendirme;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    if (Build.VERSION.SDK_INT >= 28) getWindow().getAttributes().layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
    if (b != null) yedek = b.getString("yedek");
    WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);
    hesap = new Hesap(this, this::cevapla);
    olcum = new Olcum(this);
    reklam = new Reklam(this, this::cevapla);
    alim = new Alim(this, this::cevapla);
    degerlendirme = new Degerlendirme(this, this::cevapla);
    kutu = new FrameLayout(this);
    setContentView(kutu);
    tamEkran();
    if (Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::geri);
    ac();
  }

  private void ac() {
    kutu.removeAllViews();
    hata = null;
    web = new WebView(this);
    web.setBackgroundColor(getColor(R.color.koyu));
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true); // kayıt burada durur
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setTextZoom(100); // telefonun yazı boyutu ayarı yerleşimi bozmasın
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    web.addJavascriptInterface(new Kopru(), "KulApp");
    web.setWebViewClient(new Istemci());
    web.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> sonuc, FileChooserParams p) {
        if (secim != null) secim.onReceiveValue(null);
        secim = sonuc;
        // Dosya yöneticilerinin çoğu .json türünü tanımaz: hepsi gösterilir, geçerliliğe oyun bakar
        if (baslat(new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), SEC)) return true;
        secim = null;
        return false;
      }
    });
    kutu.addView(web);
    web.loadUrl(getString(R.string.site));
  }

  private boolean bizim(Uri u) {
    Uri site = Uri.parse(getString(R.string.site));
    return site.getScheme().equals(u.getScheme()) && site.getHost().equals(u.getHost()) && u.getPath() != null && u.getPath().startsWith(site.getPath());
  }

  private class Istemci extends WebViewClient {
    private boolean bozuk;
    @Override public void onPageFinished(WebView v, String adres) { if (!bozuk && v == web) tekrar = 0; }
    // Oyunun dışına giden bağlantı tarayıcıda açılır; köprü yalnız oyunun sayfalarında kalır
    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
      if (bizim(r.getUrl())) return false;
      try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl()).addCategory(Intent.CATEGORY_BROWSABLE)); } catch (ActivityNotFoundException e) { /* açacak uygulama yok */ }
      return true;
    }
    // İnternetsiz ilk yükleme, cihazdaki kopya hazır olmadan hataya düşebiliyor; ikincisi açılıyor. Bu yüzden önce iki kez sessizce yeniden denenir
    @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
      if (!r.isForMainFrame() || v != web) return;
      bozuk = true;
      if (tekrar >= 2) { hataGoster(); return; }
      tekrar++;
      v.setVisibility(View.INVISIBLE); // tarayıcının kendi hata sayfası görünmesin
      v.postDelayed(() -> { if (v != web || isDestroyed()) return; WebView eski = web; ac(); eski.destroy(); }, 300);
    }
    // Bellek azalınca sistem sayfayı kapatabilir: oyun son kayıttan yeniden açılır
    @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
      if (v == web) { kutu.removeView(v); v.destroy(); ac(); }
      return true;
    }
  }

  private void hataGoster() {
    if (hata != null) return;
    LinearLayout l = new LinearLayout(this);
    l.setOrientation(LinearLayout.VERTICAL);
    l.setGravity(Gravity.CENTER);
    l.setBackgroundColor(getColor(R.color.koyu));
    TextView t = new TextView(this);
    t.setText(R.string.baglanti_yok);
    t.setTextColor(0xFFF4EAD6);
    t.setTextSize(18);
    t.setGravity(Gravity.CENTER);
    Button d = new Button(this);
    d.setText(R.string.yeniden_dene);
    d.setOnClickListener(x -> { tekrar = 0; WebView eski = web; ac(); eski.destroy(); });
    l.addView(t);
    LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
    p.topMargin = (int) (16 * getResources().getDisplayMetrics().density);
    l.addView(d, p);
    kutu.addView(hata = l);
  }

  // Hesap, reklam ve satın alma işlerinin sonucu oyuna döner (js/core/bridge.js)
  private void cevapla(String is, boolean oldu, String veri, String surum) {
    String js = "typeof bulutCevap==='function'&&bulutCevap(" + JSONObject.quote(is) + "," + oldu + "," + JSONObject.quote(veri) + "," + JSONObject.quote(surum) + ")";
    runOnUiThread(() -> { if (!isDestroyed()) web.evaluateJavascript(js, null); });
  }

  /** Oyunun çağırabildikleri (kullanan yerler: cloud.js, ads.js, iap.js, review.js, cloud-box.js, state.js, backup.js, screen-lock.js, back-key.js). */
  private class Kopru {
    // Kaydın kopyası. Android bu dosyayı oyuncunun kendi Google yedeğine alır (res/xml/yedek_kurallari.xml), uygulama yeniden kurulunca geri koyar
    private final File kayit = new File(getFilesDir(), "kayit.json"), yeni = new File(getFilesDir(), "kayit.yeni");
    @JavascriptInterface public synchronized void sakla(String metin) {
      try {
        if (metin == null || metin.isEmpty()) { Files.deleteIfExists(kayit.toPath()); return; }
        Files.write(yeni.toPath(), metin.getBytes(StandardCharsets.UTF_8)); // önce yanına yazılır: yarıda kesilirse eldeki kopya bozulmaz
        Files.move(yeni.toPath(), kayit.toPath(), StandardCopyOption.REPLACE_EXISTING);
      } catch (IOException e) { /* asıl kayıt oyunun kendi deposunda duruyor */ }
    }
    @JavascriptInterface public synchronized String saklanan() {
      try { return kayit.exists() ? new String(Files.readAllBytes(kayit.toPath()), StandardCharsets.UTF_8) : ""; } catch (IOException e) { return ""; }
    }
    @JavascriptInterface public boolean hesapVar() { return OyunActivity.this.hesap.var(); }
    @JavascriptInterface public String hesap() { return hesap.bilgi(); }
    @JavascriptInterface public void girisYap() { hesap.giris(); }
    @JavascriptInterface public void cikisYap() { hesap.cikis(); }
    @JavascriptInterface public void hesapSil() { hesap.sil(); }
    @JavascriptInterface public void bulutOku() { hesap.oku(); }
    @JavascriptInterface public void bulutYaz(String metin, String surum) { hesap.yaz(metin, surum); }
    @JavascriptInterface public void bulutSil(String surum) { hesap.sil(surum); }
    @JavascriptInterface public boolean olcum() { return OyunActivity.this.olcum.acik(); }
    @JavascriptInterface public void olcumYap(boolean acik) { olcum.yap(acik); }
    // Reklamlar ana iş parçacığında çalışır; hazır mı sorusu beklemeden cevaplanır
    @JavascriptInterface public void reklamBasla() { runOnUiThread(reklam::yokla); }
    @JavascriptInterface public boolean reklamHazir(String tur) { return reklam.hazir(tur); }
    @JavascriptInterface public void reklamGoster(String tur) { runOnUiThread(() -> reklam.goster(tur)); }
    @JavascriptInterface public boolean reklamIzni() { return reklam.izinSecenegi(); }
    @JavascriptInterface public void reklamIzniAc() { runOnUiThread(reklam::izinAc); }
    @JavascriptInterface public void alimUrunler(String json) { runOnUiThread(() -> alim.urunler(json)); }
    @JavascriptInterface public void alimYap(String urun) { runOnUiThread(() -> alim.yap(urun)); }
    @JavascriptInterface public void alimListe() { runOnUiThread(alim::liste); }
    @JavascriptInterface public void alimBitir(String jeton, boolean tuket) { runOnUiThread(() -> alim.bitir(jeton, tuket)); }
    @JavascriptInterface public void degerlendirHazirla() { runOnUiThread(degerlendirme::hazirla); }
    @JavascriptInterface public void degerlendir() { runOnUiThread(degerlendirme::sor); }
    @JavascriptInterface public void olay(String ad, String json) { olcum.olay(ad, json); }
    @JavascriptInterface public void kaydet(String ad, String metin) {
      runOnUiThread(() -> {
        yedek = metin;
        baslat(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/json").putExtra(Intent.EXTRA_TITLE, ad), KAYDET);
      });
    }
  }

  private boolean baslat(Intent i, int kod) {
    try { startActivityForResult(i, kod); return true; } catch (ActivityNotFoundException e) { Toast.makeText(this, R.string.dosya_yok, Toast.LENGTH_LONG).show(); return false; }
  }

  @Override protected void onActivityResult(int kod, int sonuc, Intent veri) {
    Uri u = sonuc == RESULT_OK && veri != null ? veri.getData() : null;
    if (kod == SEC && secim != null) { secim.onReceiveValue(u == null ? null : new Uri[] {u}); secim = null; }
    if (kod == KAYDET) {
      if (u != null && yedek != null) {
        boolean oldu = false;
        try (OutputStream o = getContentResolver().openOutputStream(u, "wt")) { o.write(yedek.getBytes(StandardCharsets.UTF_8)); oldu = true; } catch (Exception e) { /* aşağıda söylenir */ }
        Toast.makeText(this, oldu ? R.string.yedek_oldu : R.string.yedek_olmadi, Toast.LENGTH_LONG).show();
      }
      yedek = null;
    }
  }
  @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); if (yedek != null && yedek.length() < 200000) b.putString("yedek", yedek); }

  /** Geri tuşunu önce oyun değerlendirir; "cik" derse uygulama arka plana geçer. Oyun sayfası değilse (gizlilik) bir önceki sayfaya döner. */
  private void geri() {
    if (hata != null) { moveTaskToBack(true); return; }
    web.evaluateJavascript("typeof geriTusu==='function'?geriTusu():'yok'", s -> {
      if ("\"cik\"".equals(s)) moveTaskToBack(true);
      else if (!"\"oyunda\"".equals(s)) { if (web.canGoBack()) web.goBack(); else moveTaskToBack(true); }
    });
  }
  @SuppressWarnings("deprecation") @Override public void onBackPressed() { geri(); } // Android 12 ve öncesi

  @SuppressWarnings("deprecation") private void tamEkran() {
    if (Build.VERSION.SDK_INT >= 30) {
      getWindow().setDecorFitsSystemWindows(false);
      WindowInsetsController c = getWindow().getInsetsController();
      if (c != null) { c.hide(WindowInsets.Type.systemBars()); c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); }
    } else getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
  }
  @Override public void onWindowFocusChanged(boolean odak) { super.onWindowFocusChanged(odak); if (odak) tamEkran(); }
  @Override protected void onPause() { web.onPause(); reklam.durakla(); super.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); reklam.devam(); }
  @Override protected void onDestroy() { alim.kapat(); kutu.removeAllViews(); web.destroy(); super.onDestroy(); }
}
