# Android paketi

Oyunu `https://viscora-game.github.io/K-l-Tac-/` adresinden kendi ekranında (WebView) tam ekran açan küçük bir pakettir; araya tarayıcı girmez. Tek ekranı `OyunActivity.java`: çubukları gizler, geri tuşunu oyuna sorar, kaydın kopyasını Android yedeği için saklar, yedek dosyasını kaydettirir ve seçtirir (oyun tarafında `KulApp` ve `geriTusu`). Kayıt uygulamanın kendi deposunda durur, tarayıcıdaki kayıtla ortak değildir. `main` dalına gönderilen her oyun değişikliği siteye, oradan telefonlara gelir; mağazaya yeni paket yüklemek yalnız bu klasör değişince gerekir.

## İlk yayın

1. **Site:** Depoda Settings > Pages > Source: "GitHub Actions". Sonraki gönderimde oyun adreste yayınlanır.
2. **İmza anahtarı** (bir kez; dosyayı ve parolayı kaybetme, depoya koyma). `android` klasöründe:
   `keytool -genkeypair -v -keystore kul-taci.jks -alias kul-taci -keyalg RSA -keysize 2048 -validity 10000`
   Yanına `keystore.properties` yaz:
   ```
   storeFile=kul-taci.jks
   storePassword=...
   keyAlias=kul-taci
   keyPassword=...
   ```
3. **Paket:** `gradlew bundleRelease` → `app/build/outputs/bundle/release/app-release.aab`. Play Console'a bunu yükle.
4. **Doğrulama:** Oyun bağlantılarının doğrudan uygulamada açılması için `viscora-game.github.io` deposundaki `.well-known/assetlinks.json` listesine aşağıdaki kayıt eklenir (diğer oyunların kayıtları kalır). Parmak izleri: Play Console > Uygulama bütünlüğü sayfasındaki "uygulama imzalama anahtarı" ve kendi yükleme anahtarın.
   ```json
   { "relation": ["delegate_permission/common.handle_all_urls"],
     "target": { "namespace": "android_app", "package_name": "com.crownofash.game", "sha256_cert_fingerprints": ["..."] } }
   ```

5. **Firebase** (giriş, bulut kaydı, istatistik): Firebase konsolu > Crown of Ash (`crown-of-ash`) > Project settings > `google-services.json` dosyasını indirip `android/app/` içine koy. Depoya girmez; dosya olmadan derlenen oyun hesapsız ve istatistiksiz çalışır. Veritabanı kuralları `firebase/firestore.rules`; değişirse konsoldaki Firestore > Rules sayfasına da yazılır. Yeni imza anahtarının SHA-1'i aynı sayfaya eklenmezse giriş çalışmaz.

Giriş ve kayıt istekleri `Hesap.java`, istatistikler `Olcum.java` içinde; hangi kaydın geçerli olduğuna `js/core/cloud.js` karar verir.

## Reklam

AdMob uygulaması "Crown of Ash", kimlikler `app/build.gradle` içinde. Avrupa izin mesajı AdMob > Gizlilik ve mesajlaşma sayfasında "Crown of Ash GDPR". Kendi gerçek reklamlarına dokunma, hesap kapatılabilir: denemek için `gradlew assembleDebug` ile çıkan ayrı uygulama ("com.crownofash.game.deneme") Google'ın örnek reklamlarını gösterir ve izin penceresini Avrupa'daymış gibi açar (`-Pcihaz=` ile logcat'te yazan cihaz numarası, `-Padres=` ile denenecek adres verilir).

Sonraki paketlerde `app/build.gradle` içindeki `versionCode` artırılır. Paket adı ve site adresi yayından sonra değişmemeli: kayıtlar adrese bağlıdır.
