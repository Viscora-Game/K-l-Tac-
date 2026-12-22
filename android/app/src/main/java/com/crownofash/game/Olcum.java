package com.crownofash.game;

import android.content.Context;
import android.content.SharedPreferences;
import android.os.Bundle;
import android.telephony.TelephonyManager;
import com.google.firebase.FirebaseApp;
import com.google.firebase.analytics.FirebaseAnalytics;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Iterator;
import java.util.Locale;
import java.util.Set;
import org.json.JSONException;
import org.json.JSONObject;

/** Oyun istatistikleri (Google Analytics). Reklam kimliği toplanmaz, hesapla eşleştirilmez, oyuncu ayarlardan kapatabilir. */
final class Olcum {
  // Önceden izin istenen ülkeler (AB, AEA, Birleşik Krallık, İsviçre): oyuncu kendisi açana kadar kapalı
  private static final Set<String> IZINLI = new HashSet<>(Arrays.asList("AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH"));
  private final Context c;
  private final SharedPreferences ayar;

  Olcum(Context c) { this.c = c; ayar = c.getSharedPreferences("olcum", Context.MODE_PRIVATE); uygula(); }

  boolean acik() { return ayar.getBoolean("acik", !izinGerek()); }
  void yap(boolean acik) { ayar.edit().putBoolean("acik", acik).apply(); uygula(acik); }
  private void uygula() { uygula(acik()); }
  private void uygula(boolean acik) { if (var()) FirebaseAnalytics.getInstance(c).setAnalyticsCollectionEnabled(acik); }
  private boolean var() { return !FirebaseApp.getApps(c).isEmpty(); }

  private boolean izinGerek() {
    TelephonyManager t = (TelephonyManager) c.getSystemService(Context.TELEPHONY_SERVICE);
    String sebeke = t == null || t.getNetworkCountryIso() == null ? "" : t.getNetworkCountryIso().toUpperCase(Locale.ROOT);
    return IZINLI.contains(sebeke.isEmpty() ? Locale.getDefault().getCountry() : sebeke);
  }

  void olay(String ad, String json) {
    if (!var() || !acik()) return;
    Bundle b = new Bundle();
    try {
      JSONObject o = new JSONObject(json);
      for (Iterator<String> i = o.keys(); i.hasNext();) { String k = i.next(); Object v = o.get(k); if (v instanceof Number) b.putLong(k, ((Number) v).longValue()); else b.putString(k, String.valueOf(v)); }
    } catch (JSONException e) { return; }
    FirebaseAnalytics.getInstance(c).logEvent(ad, b);
  }
}
