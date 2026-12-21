# Android paketi (TWA)

Oyunu `https://viscora-game.github.io/K-l-Tac-/` adresinden tam ekran açan küçük bir pakettir. `main` dalına gönderilen her oyun değişikliği siteye, oradan telefonlara gelir; mağazaya yeni paket yüklemek yalnız bu klasör değişince gerekir.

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
4. **Doğrulama:** Adres çubuğunun görünmemesi için `viscora-game.github.io` deposundaki `.well-known/assetlinks.json` listesine aşağıdaki kayıt eklenir (diğer oyunların kayıtları kalır). Parmak izleri: Play Console > Uygulama bütünlüğü sayfasındaki "uygulama imzalama anahtarı" ve kendi yükleme anahtarın.
   ```json
   { "relation": ["delegate_permission/common.handle_all_urls"],
     "target": { "namespace": "android_app", "package_name": "com.viscoragame.kultaci", "sha256_cert_fingerprints": ["..."] } }
   ```

Sonraki paketlerde `app/build.gradle` içindeki `versionCode` artırılır. Paket adı ve site adresi yayından sonra değişmemeli: kayıtlar adrese bağlıdır.
