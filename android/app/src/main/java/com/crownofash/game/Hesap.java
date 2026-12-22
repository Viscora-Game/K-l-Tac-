package com.crownofash.game;

import android.app.Activity;
import android.os.CancellationSignal;
import androidx.credentials.ClearCredentialStateRequest;
import androidx.credentials.Credential;
import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.CustomCredential;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.exceptions.ClearCredentialException;
import androidx.credentials.exceptions.GetCredentialCancellationException;
import androidx.credentials.exceptions.GetCredentialException;
import com.google.android.gms.tasks.Tasks;
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;
import com.google.firebase.FirebaseApp;
import com.google.firebase.auth.AuthCredential;
import com.google.firebase.auth.FirebaseAuth;
import com.google.firebase.auth.FirebaseAuthRecentLoginRequiredException;
import com.google.firebase.auth.FirebaseUser;
import com.google.firebase.auth.GoogleAuthProvider;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Scanner;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONException;
import org.json.JSONObject;

/** Google ile giriş ve bulut kaydı. Oturum burada durur, oyunun sayfası yalnız sonucu görür. Hangi kaydın geçerli olduğuna js/core/cloud.js karar verir. */
final class Hesap {
  /** is: oyunun çağırdığı köprü adı. Olmadıysa veri: iptal, ag, yok, cakisma ya da hata. */
  interface Cevap { void ver(String is, boolean oldu, String veri, String surum); }
  private interface Kimlik { void al(AuthCredential c) throws Exception; }

  private final Activity ekran;
  private final Cevap cevap;
  private final ExecutorService sira = Executors.newSingleThreadExecutor(); // istekler sırayla gider

  Hesap(Activity ekran, Cevap cevap) { this.ekran = ekran; this.cevap = cevap; }

  /** Firebase ayarı pakete konmuş mu? (app/google-services.json) */
  boolean var() { return !FirebaseApp.getApps(ekran).isEmpty(); }
  private FirebaseUser kim() { return var() ? FirebaseAuth.getInstance().getCurrentUser() : null; }

  String bilgi() {
    FirebaseUser u = kim();
    if (u == null) return "";
    try { return new JSONObject().put("id", u.getUid()).put("mail", u.getEmail() == null ? "" : u.getEmail()).toString(); } catch (JSONException e) { return ""; }
  }

  void giris() { googleSor("girisYap", c -> { Tasks.await(FirebaseAuth.getInstance().signInWithCredential(c)); cevap.ver("girisYap", true, "", ""); }); }

  void cikis() {
    if (var()) FirebaseAuth.getInstance().signOut();
    CredentialManager.create(ekran).clearCredentialStateAsync(new ClearCredentialStateRequest(), new CancellationSignal(), sira, new CredentialManagerCallback<Void, ClearCredentialException>() {
      @Override public void onResult(Void v) { cevap.ver("cikisYap", true, "", ""); }
      @Override public void onError(ClearCredentialException e) { cevap.ver("cikisYap", true, "", ""); } // oturum zaten kapandı
    });
  }

  /** Önce buluttaki kayıt, sonra hesap silinir. Giriş eskiyse Google hesabı bir kez daha sorulur. */
  void sil() {
    calis("hesapSil", () -> {
      kayitSil("");
      try { Tasks.await(kim().delete()); } catch (ExecutionException e) {
        if (!(e.getCause() instanceof FirebaseAuthRecentLoginRequiredException)) throw e;
        googleSor("hesapSil", c -> { Tasks.await(kim().reauthenticate(c)); kayitSil(""); Tasks.await(kim().delete()); cevap.ver("hesapSil", true, "", ""); });
        return;
      }
      cevap.ver("hesapSil", true, "", "");
    });
  }

  void oku() {
    calis("bulutOku", () -> {
      JSONObject o = istek("GET", "", null);
      cevap.ver("bulutOku", true, o.getJSONObject("fields").getJSONObject("veri").getString("stringValue"), o.getString("updateTime"));
    });
  }
  /** surum: bulutta en son görülen kayıt, boşsa hiç kayıt olmamalı. Tutmuyorsa sunucu yazmaz: başka cihazın ilerlemesi ezilmez. */
  void yaz(String metin, String surum) {
    calis("bulutYaz", () -> {
      JSONObject govde = new JSONObject().put("fields", new JSONObject().put("veri", new JSONObject().put("stringValue", metin)));
      cevap.ver("bulutYaz", true, "", istek("PATCH", surum.isEmpty() ? "?currentDocument.exists=false" : kosul(surum), govde).getString("updateTime"));
    });
  }
  void sil(String surum) { calis("bulutSil", () -> { kayitSil(surum); cevap.ver("bulutSil", true, "", ""); }); }

  private void kayitSil(String surum) throws Exception {
    try { istek("DELETE", surum.isEmpty() ? "" : kosul(surum), null); } catch (Olmadi e) { if (!"yok".equals(e.getMessage())) throw e; }
  }
  private static String kosul(String surum) throws IOException { return "?currentDocument.updateTime=" + URLEncoder.encode(surum, "UTF-8"); }

  /** Firestore'a tek belgelik istek: kayitlar/{hesap}. Erişimi firebase/firestore.rules sınırlar. */
  private JSONObject istek(String yontem, String ek, JSONObject govde) throws Exception {
    FirebaseUser u = kim();
    if (u == null) throw new Olmadi("hata");
    String jeton = Tasks.await(u.getIdToken(false)).getToken();
    HttpURLConnection b = (HttpURLConnection) new URL("https://firestore.googleapis.com/v1/projects/" + ekran.getString(R.string.project_id) + "/databases/(default)/documents/kayitlar/" + u.getUid() + ek).openConnection();
    try {
      b.setRequestMethod(yontem);
      b.setConnectTimeout(15000);
      b.setReadTimeout(15000);
      b.setRequestProperty("Authorization", "Bearer " + jeton);
      if (govde != null) {
        b.setDoOutput(true);
        b.setRequestProperty("Content-Type", "application/json; charset=utf-8");
        try (OutputStream o = b.getOutputStream()) { o.write(govde.toString().getBytes(StandardCharsets.UTF_8)); }
      }
      int kod = b.getResponseCode();
      String metin;
      try (InputStream i = kod < 400 ? b.getInputStream() : b.getErrorStream()) { metin = i == null ? "" : metin(i); }
      if (kod < 400) return new JSONObject(metin.isEmpty() ? "{}" : metin);
      boolean kosullu = !ek.isEmpty();
      if (kosullu && (kod == 404 || kod == 409 || metin.contains("FAILED_PRECONDITION"))) throw new Olmadi("cakisma");
      throw new Olmadi(kod == 404 ? "yok" : "hata");
    } finally { b.disconnect(); }
  }
  private static String metin(InputStream i) { Scanner s = new Scanner(i, "UTF-8").useDelimiter("\\A"); return s.hasNext() ? s.next() : ""; }

  private void googleSor(String is, Kimlik sonra) {
    GetCredentialRequest r = new GetCredentialRequest.Builder().addCredentialOption(new GetSignInWithGoogleOption.Builder(ekran.getString(R.string.default_web_client_id)).build()).build();
    ekran.runOnUiThread(() -> CredentialManager.create(ekran).getCredentialAsync(ekran, r, new CancellationSignal(), sira, new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() {
      @Override public void onResult(GetCredentialResponse c) {
        dene(is, () -> {
          Credential k = c.getCredential();
          if (!(k instanceof CustomCredential) || !GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(k.getType())) throw new Olmadi("hata");
          sonra.al(GoogleAuthProvider.getCredential(GoogleIdTokenCredential.createFrom(k.getData()).getIdToken(), null));
        });
      }
      @Override public void onError(GetCredentialException e) { cevap.ver(is, false, e instanceof GetCredentialCancellationException ? "iptal" : "hata", ""); }
    }));
  }

  private interface Is { void yap() throws Exception; }
  private static final class Olmadi extends Exception { Olmadi(String neden) { super(neden); } }
  private void calis(String is, Is i) { sira.execute(() -> dene(is, i)); }
  // Oyun her isteğe tek cevap bekler: hata ne olursa olsun cevapsız kalmaz
  private void dene(String is, Is i) {
    try { i.yap(); } catch (Olmadi e) { cevap.ver(is, false, e.getMessage(), ""); } catch (IOException e) { cevap.ver(is, false, "ag", ""); } catch (Exception e) { cevap.ver(is, false, "hata", ""); }
  }
}
