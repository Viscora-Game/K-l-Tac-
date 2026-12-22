package com.crownofash.game;

import android.app.Activity;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.RequestConfiguration;
import com.google.android.gms.ads.interstitial.InterstitialAd;
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;
import com.google.android.ump.ConsentDebugSettings;
import com.google.android.ump.ConsentInformation;
import com.google.android.ump.ConsentRequestParameters;
import com.google.android.ump.UserMessagingPlatform;

/** Geçiş ve ödüllü reklamlar (AdMob) ile Avrupa izin penceresi (UMP). İzin sonucu gelmeden reklam istenmez. Ne zaman gösterileceğine oyun karar verir (js/core/ads.js). */
final class Reklam {
  private static final long OMUR = 55 * 60000, ARA = 60000; // yüklenen reklam bir saatte eskir; yüklenemeyen en erken bir dakika sonra yeniden denenir
  private final Activity a;
  private final Hesap.Cevap cevap;
  private final ConsentInformation izin;
  private final Yuva gecis = new Yuva(false), odul = new Yuva(true);
  private final Handler saat = new Handler(Looper.getMainLooper());
  private boolean istendi, basladi, gosteriliyor, onde;
  private Yuva acik; // ekrandaki reklam
  private Runnable sonuc; // oyun öne gelince verilecek cevap

  Reklam(Activity a, Hesap.Cevap cevap) { this.a = a; this.cevap = cevap; izin = UserMessagingPlatform.getConsentInformation(a); }

  /** Her açılışta bir kez, ana ekran gelince: gerekiyorsa izin penceresi çıkar, sonra reklamlar yüklenir. */
  void basla() {
    if (istendi) return;
    istendi = true;
    ConsentRequestParameters.Builder p = new ConsentRequestParameters.Builder();
    if (a.getResources().getBoolean(R.bool.reklam_deneme)) p.setConsentDebugSettings(new ConsentDebugSettings.Builder(a).setDebugGeography(ConsentDebugSettings.DebugGeography.DEBUG_GEOGRAPHY_EEA).addTestDeviceHashedId(a.getString(R.string.reklam_deneme_cihaz)).build());
    izin.requestConsentInfoUpdate(a, p.build(),
        () -> { if (!a.isDestroyed()) UserMessagingPlatform.loadAndShowConsentFormIfRequired(a, e -> yukle()); },
        e -> { istendi = false; yukle(); }); // internet yok: önceki açılışta verilen izin geçerlidir
    yukle();
  }
  private void yukle() {
    if (basladi || a.isDestroyed() || !izin.canRequestAds()) return;
    basladi = true;
    new Thread(() -> {
      MobileAds.setRequestConfiguration(new RequestConfiguration.Builder().setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_T).build());
      MobileAds.initialize(a.getApplicationContext(), s -> a.runOnUiThread(() -> { gecis.iste(); odul.iste(); }));
    }).start();
  }

  boolean hazir(String tur) { return yuva(tur).hazir(); }
  void yokla() { if (!istendi) basla(); else if (basladi) { gecis.iste(); odul.iste(); } }
  private Yuva yuva(String tur) { return "odul".equals(tur) ? odul : gecis; }

  /** Reklam kapanınca oyuna bir kez "reklamGoster" cevabı gider; oldu: ödül kazanıldı (geçişte: gösterildi). */
  void goster(String tur) {
    Yuva y = yuva(tur);
    if (gosteriliyor || !y.hazir()) { cevap.ver("reklamGoster", false, "yok", ""); return; }
    gosteriliyor = true; acik = y;
    y.goster();
  }

  // Cevap oyun öne geldikten sonra verilir: ses, çizim ve yeni ekran ancak o zaman sorunsuz başlar (sayfanın görünür olması çeyrek saniyeyi bulmaz)
  private void bildir(boolean oldu, String veri) {
    sonuc = () -> cevap.ver("reklamGoster", oldu, veri, "");
    if (onde) ilet();
  }
  private void ilet() { if (sonuc != null) { Runnable r = sonuc; sonuc = null; saat.postDelayed(r, 250); } }
  void durakla() { onde = false; }
  /** Simgeye dokunup dönmek reklam ekranını haber vermeden kapatabilir: oyun öndeyse reklam bitmiştir, cevapsız bırakılmaz. */
  void devam() {
    onde = true;
    ilet();
    if (gosteriliyor) saat.postDelayed(() -> { if (onde && gosteriliyor && acik != null) acik.kapandi("yarida"); }, 1500);
  }

  boolean izinSecenegi() { return izin.getPrivacyOptionsRequirementStatus() == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED; }
  void izinAc() { UserMessagingPlatform.showPrivacyOptionsForm(a, e -> { yukle(); cevap.ver("reklamIzniAc", e == null, "", ""); }); }

  /** Bir reklam türünün eldeki örneği. Bütün işler ana iş parçacığında; hazir() köprüden de okunur. */
  private final class Yuva {
    private final boolean odullu;
    private InterstitialAd gecisReklami;
    private RewardedAd odulReklami;
    private volatile long geldi; // yüklendiği an, 0: elde yok
    private long denendi = -ARA;
    private boolean yukleniyor, kazandi, gosterilmedi;
    Yuva(boolean odullu) { this.odullu = odullu; }

    boolean hazir() { long g = geldi; return g > 0 && SystemClock.elapsedRealtime() - g < OMUR; }

    void iste() {
      long simdi = SystemClock.elapsedRealtime();
      if (yukleniyor || gosteriliyor || hazir() || simdi - denendi < ARA || a.isDestroyed() || !izin.canRequestAds()) return;
      yukleniyor = true; denendi = simdi; geldi = 0; gecisReklami = null; odulReklami = null;
      AdRequest r = new AdRequest.Builder().build();
      if (odullu) RewardedAd.load(a, a.getString(R.string.reklam_odul), r, new RewardedAdLoadCallback() {
        @Override public void onAdLoaded(RewardedAd ad) { odulReklami = ad; bitti(true); }
        @Override public void onAdFailedToLoad(LoadAdError e) { bitti(false); }
      });
      else InterstitialAd.load(a, a.getString(R.string.reklam_gecis), r, new InterstitialAdLoadCallback() {
        @Override public void onAdLoaded(InterstitialAd ad) { gecisReklami = ad; bitti(true); }
        @Override public void onAdFailedToLoad(LoadAdError e) { bitti(false); }
      });
    }
    private void bitti(boolean oldu) { yukleniyor = false; geldi = oldu ? SystemClock.elapsedRealtime() : 0; }

    void goster() {
      kazandi = false; gosterilmedi = false; geldi = 0;
      FullScreenContentCallback c = new FullScreenContentCallback() {
        @Override public void onAdDismissedFullScreenContent() { kapandi(""); }
        @Override public void onAdFailedToShowFullScreenContent(AdError e) { gosterilmedi = true; kapandi("yok"); }
      };
      if (odullu) { odulReklami.setFullScreenContentCallback(c); odulReklami.show(a, r -> kazandi = true); }
      else { gecisReklami.setFullScreenContentCallback(c); gecisReklami.show(a); }
    }
    private void kapandi(String veri) {
      if (acik != this) return; // her gösterime tek cevap
      acik = null; gosteriliyor = false; gecisReklami = null; odulReklami = null; denendi = -ARA;
      bildir(odullu ? kazandi : !gosterilmedi, veri);
      iste();
    }
  }
}
