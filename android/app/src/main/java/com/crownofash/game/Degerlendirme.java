package com.crownofash.game;

import android.app.Activity;
import com.google.android.play.core.review.ReviewInfo;
import com.google.android.play.core.review.ReviewManager;
import com.google.android.play.core.review.ReviewManagerFactory;

/** Google Play'in kendi puanlama penceresi. Çıkıp çıkmayacağına Play karar verir ve sonucu söylemez; oyun her durumda sürer. Ne zaman sorulacağı js/core/review.js'te. */
final class Degerlendirme {
  private final Activity a;
  private final Hesap.Cevap cevap;
  private final ReviewManager play;
  private ReviewInfo bilgi;

  Degerlendirme(Activity a, Hesap.Cevap cevap) { this.a = a; this.cevap = cevap; play = ReviewManagerFactory.create(a); }

  /** Pencere birazdan sorulacak: bilgisi önden alınır ki oyuncu beklemesin. */
  void hazirla() { play.requestReviewFlow().addOnCompleteListener(t -> bilgi = t.isSuccessful() ? t.getResult() : null); }

  void sor() {
    if (bilgi == null || a.isDestroyed()) { cevap.ver("degerlendir", false, "", ""); return; }
    play.launchReviewFlow(a, bilgi).addOnCompleteListener(t -> cevap.ver("degerlendir", t.isSuccessful(), "", ""));
    bilgi = null;
  }
}
