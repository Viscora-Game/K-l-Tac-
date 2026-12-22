# Credential Manager, Play Hizmetleri sağlayıcısını adıyla yükler
-if class androidx.credentials.CredentialManager
-keep class androidx.credentials.playservices.** { *; }
# Reklam kitaplığının kullandığı WorkManager veritabanını (Room 2.2.5) adıyla ve boş kurucusuyla açar. Room'un kendi kuralı kurucuyu korumuyor: bu satır olmadan küçültülmüş paket açılışta çöker
-keep class * extends androidx.room.RoomDatabase { <init>(); }
