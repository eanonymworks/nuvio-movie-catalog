# Nuvio Movie Catalog

**[Türkçe](#türkçe) · [English](#english)**

## Türkçe

Nuvio’da ne izleyeceğine karar vermek için film ve dizileri türe, temaya, platforma, ülkeye veya döneme göre keşfet. **Nuvio Movie Catalog**, TMDB verileriyle Nuvio ana ekranına keşif satırları ekler. Koleksiyonlar, aynı başlıklara ve daha fazlasına klasörler üzerinden göz atmanı sağlar. İkisini birlikte kullanabilirsin.

| Nuvio’da nerede? | Nasıl eklenir? |
| --- | --- |
| **Ana ekrandaki katalog satırları** | Manifest adresini Nuvio’ya yapıştır. |
| **Hesabındaki koleksiyonlar** | JSON dosyasını indir ve Nuvio web sitesinde içe aktar. |

### Kataloğu Nuvio’ya ekle

Türkçe manifest adresini kopyala.

```text
https://eanonymworks.github.io/nuvio-movie-catalog/tr/manifest.json
```

1. Nuvio’da **Ayarlar → Eklentiler** bölümünü aç.
2. URL ile eklenti ekleme seçeneğini seç ve manifest adresini yapıştır.
3. Kurulumu onayla. Katalog satırları ana ekranda görünür.

### Koleksiyonları içe aktar

**[Türkçe koleksiyonları indir](https://eanonymworks.github.io/nuvio-movie-catalog/?download=tr)** · `collections.json`

1. Yukarıdaki bağlantıya tıklayarak JSON dosyasını indir. Tarayıcı indirmeyi başlatmazsa açılan sayfadaki indirme bağlantısını kullan.
2. Nuvio hesabına giriş yap. [Nuvio web sitesi](https://nuvio.tv/)
3. **Hesap → Koleksiyonlar → İçe Aktar** (**Account → Collections → Import**) bölümünü aç.
4. İndirdiğin `collections.json` dosyasını seç ve içe aktarmayı onayla. Koleksiyonlar hesabına eklenir ve Nuvio ile senkronize edilir.

### Neler keşfedebilirsin?

- **Yeni ve Popüler** bölümünde öne çıkan önerilere, yeni çıkan yapımlara, popüler listelere ve IMDb puanı yüksek yapımlara göz at.
- **Türler ve Temalar** ile bilim kurgu, gizem veya belgesel seç ya da zaman yolculuğu, yapay zekâ ve kitap uyarlamaları gibi konulara dal.
- **Platformlar, Dünya Sinemaları ve On Yıllar** ile Netflix, MUBI veya Prime Video kataloglarını, farklı ülkelerin sinemalarını ve 1930’lardan 2020’lere uzanan dönemleri keşfet.
- **Yerli** koleksiyonunda Türk filmlerine ve dizilerine ulaş. **Ödüllü Filmler** ve **Seri Filmler** koleksiyonlarında ödül seçkilerini ve film serilerini bul.

Katalog eklentisi keşif ve listeleme içindir. Oynatma, Nuvio’da kullandığın kaynaklara bağlıdır.

### Kendi kataloğunu yayımla

1. Depoyu fork’la ve **Settings → Pages → Build and deployment → Source** altında **GitHub Actions**’ı seç.
2. **Settings → Secrets and variables → Actions** bölümünde `TMDB_KEY` adlı depo secret’ını oluştur. TMDB API anahtarını veya API Read Access Token’ını kullan.
3. **Actions → Nuvio Catalog Pages → Run workflow** ile yayını başlat. İş akışı ayrıca `main` dalına yapılan push’larda ve günlük zamanlamayla çalışır.
4. Yayın tamamlandığında GitHub Pages siteni aç. Manifest adreslerini sayfadaki kopyalama düğmelerinden alabilirsin.

`build.mjs`, varsayılan katalogları `collections.json` ve `collections-en.json` dosyalarından üretir. Özel katalog ayarları için `CONFIG_URL` secret’ına doğrudan bir JSON adresi ver. Öne çıkan öneriler için yapılandırmada `curated.on` açıkken `curated.tmdb_list_id` veya `CURATED_URL` secret’ı kullanılabilir. Yerel derleme için Node.js 22 ile `TMDB_KEY` ortam değişkenini ayarla ve `node build.mjs` komutunu çalıştır. İsteğe bağlı `CONFIG_FILE` yerel ayar dosyasının yolunu alır. Çıktılar `dist/` klasörüne yazılır.

---

## English

Find your next movie or series in Nuvio by browsing genres, themes, platforms, countries, and decades. **Nuvio Movie Catalog** uses TMDB data to add discovery rows to your home screen. Collections give you a folder-based way to explore those categories and more. You can use both together.

| Where in Nuvio? | How to add it |
| --- | --- |
| **Catalog rows on your home screen** | Paste the manifest URL into Nuvio. |
| **Collections in your account** | Download the JSON file and import it on the Nuvio website. |

### Add the catalog to Nuvio

Copy the English manifest URL.

```text
https://eanonymworks.github.io/nuvio-movie-catalog/en/manifest.json
```

1. In Nuvio, open **Settings → Add-ons**.
2. Choose the option to add an add-on by URL and paste the manifest address.
3. Confirm the installation. The catalog rows appear on your home screen.

### Import the collections

**[Download English collections](https://eanonymworks.github.io/nuvio-movie-catalog/?download=en)** · `collections-en.json`

1. Click the link above to download the JSON file. If the download doesn’t start, use the download link on the page that opens.
2. Sign in to your Nuvio account. [Nuvio website](https://nuvio.tv/)
3. Open **Account → Collections → Import**.
4. Select `collections-en.json` and confirm the import. The collections are added to your account and synced with Nuvio.

### What can you discover?

- **New & Popular** brings together Featured Picks, New Releases, Trending Now, and Top Rated on IMDb.
- **Genres and Themes** let you browse science fiction, mystery, or documentaries, or explore topics such as time travel, AI, and book adaptations.
- **Platforms, World Cinema, and Decades** cover services such as Netflix, MUBI, and Prime Video, cinema from around the world, and releases from the 1930s to the 2020s.
- **Award Winners** includes selections from the Oscars, Golden Globes, and Cannes. **Movie Series** groups films from the same franchise.

The catalog add-on is for discovery and browsing. Playback depends on the sources you use in Nuvio.

### Publish your own catalog

1. Fork this repository and select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**.
2. Under **Settings → Secrets and variables → Actions**, create a repository secret named `TMDB_KEY`. Use your TMDB API key or API Read Access Token.
3. Start the deployment from **Actions → Nuvio Catalog Pages → Run workflow**. The workflow also runs on pushes to `main` and on a daily schedule.
4. Open your GitHub Pages site once deployment finishes. Use the copy buttons on the page to get your manifest URLs.

`build.mjs` generates the default catalogs from `collections.json` and `collections-en.json`. To use custom catalog settings, set the `CONFIG_URL` secret to a direct JSON URL. With `curated.on` enabled, you can use `curated.tmdb_list_id` or the `CURATED_URL` secret for Featured Picks. To build locally, use Node.js 22, set the `TMDB_KEY` environment variable, and run `node build.mjs`. The optional `CONFIG_FILE` variable accepts the path to a local settings file. The build writes its output to `dist/`.
