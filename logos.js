// Station pictures, one per line: name|image address. These load from the stations' own sites; a coloured tile shows if one is missing.
const LOGOS = String.raw`BBC Radio 1|https://cdn-profiles.tunein.com/s24939/images/logod.png
BBC Radio 1Xtra|https://cdn-profiles.tunein.com/s20277/images/logod.png
BBC Radio 2|https://cdn-radiotime-logos.tunein.com/s24940q.png
BBC Radio 3|https://cdn-radiotime-logos.tunein.com/s24941q.png
BBC Radio 3 Unwind|https://cdn-radiotime-logos.tunein.com/s24941q.png
BBC Radio 4|https://cdn-radiotime-logos.tunein.com/s25419q.png
BBC Radio 4 Extra|https://cdn-radiotime-logos.tunein.com/s6839q.png
BBC Radio 5 Live|https://cdn-radiotime-logos.tunein.com/s24943q.png
BBC Radio 6 Music|https://cdn-radiotime-logos.tunein.com/s44491q.png
BBC Asian Network|https://www.celsoazevedo.com/files/2026/bbc-asian-network.png
BBC Radio Humberside|https://www.celsoazevedo.com/files/2026/bbc-radio-humberside.png
BBC World Service|https://cdn.vox-cdn.com/thumbor/FOKCcOpam5-0m4VfrxvfzMdDK6I=/10x0:610x400/1400x1400/filters:focal(10x0:610x400):format(jpeg)/cdn.vox-cdn.com/assets/958975/bbc_world_service.jpeg
Hull's 107FM|https://www.celsoazevedo.com/files/2026/hulls-107fm.png
Capital Yorkshire East|https://cdn-profiles.tunein.com/s241396/images/logod.jpg
Heart Yorkshire|https://www.celsoazevedo.com/files/2026/heart-yorkshire.png
0N Jazz|https://www.0nradio.com/logos/0n-jazz_600x600.jpg
0N Smooth Jazz|https://www.0nradio.com/logos/0n-smooth-jazz_600x600.jpg
181.fm BeBop|https://www.181.fm/favicon.ico
Blues Radio|https://www.247onlineradio.com/wp-content/uploads/2023/04/247-Blues-Radio.jpg
Ella Radio Bebop|https://www.google.com/s2/favicons?sz=128&domain=ella-radio.de
Ella Radio Latin Jazz|https://www.google.com/s2/favicons?sz=128&domain=ella-radio.de
Exclusively Ella Fitzgerald|https://you.radio/cdn-cgi/image/width=400,quality=75/https://manager.uber.radio/static/uploads/station/5a9dbcbd-8bae-488a-8e04-5cf645c13562.jpg
Exclusively Frank Sinatra|https://you.radio/cdn-cgi/image/width=400,quality=75/https://manager.uber.radio/static/uploads/station/c1dddbeb-24eb-4f77-8fe4-594956fc5c68.jpg
Jazz FM|https://media.bauerradio.com/image/upload/c_crop,g_custom/v1611760753/brand_manager/stations/opvujcfdxb0moorzdjl6.png
Jazz Radio Blues|https://www.jazzradio.fr/apple-touch-icon-120x120.png
Jazz Radio Fusion|https://www.allzicradio.com/media/radios/jazzradio-1400x1400_fusion.png
Jazz Radio Jazz & Classique|https://www.jazzradio.fr/apple-touch-icon-120x120.png
Jazz Radio|https://www.jazzradio.fr/apple-touch-icon-120x120.png
Jazz24|https://www.google.com/s2/favicons?sz=128&domain=jazz24.org
KJazz Bebop Channel|https://www.google.com/s2/favicons?sz=128&domain=kkjz.org
KracRadio Jazz|https://kracradio.com/channels/jazz.webp
Nostalgie Jazz|https://www.google.com/s2/favicons?sz=128&domain=nostalgie.fr
Piano Jazz Lounge|https://i.ibb.co/MkhwYrRM/Piano-Jazz-Lounge.png
Podjazz Radio|https://www.google.com/s2/favicons?sz=128&domain=podjazz.net
Radio Swiss Jazz|https://www.radioswissjazz.ch/social-media/rsj-web.png
Smooth Jazz Florida|https://img1.wsimg.com/isteam/ip/93edd3ac-b031-446a-99c8-fe88e7f00e40/smooth%20jazz%20logo%2012-20-2013%201400X1400%20(20-0002.png
SmoothJazz.com|https://www.google.com/s2/favicons?sz=128&domain=smoothjazz.com
Splash Jazz|https://www.google.com/s2/favicons?sz=128&domain=splashradio.eu
TSF Jazz|https://www.google.com/s2/favicons?sz=128&domain=tsfjazz.com
WBGO Newark|https://www.google.com/s2/favicons?sz=128&domain=wbgo.org
WWOZ New Orleans|https://www.google.com/s2/favicons?sz=128&domain=wwoz.org
Radio Salsa Peru|https://static.mytuner.mobi/media/tvos_radios/594/radio-salsa-peru.de606443.jpg
Caracas Salsa Romántica|https://zenoimages.s3.us-west-001.backblazeb2.com/0554b123-d7ae-4423-82d8-a969a6f97871/cards/3b6a52c2-0705-4968-8d5e-a43023c4c452
Latina Stereo Medellín|https://www.google.com/s2/favicons?sz=128&domain=latinastereo.com
Olímpica Stereo Cali|https://olimpicastereo.com.co/_next/image?url=https%3A%2F%2Fstrapi-aws-s3-images-olimpica-stereo-bucket.s3.us-east-1.amazonaws.com%2Flogo_olimpica_stereo_179b80381a.webp&w=384&q=75
Olímpica Stereo Medellín|https://olimpicastereo.com.co/_next/image?url=https%3A%2F%2Fstrapi-aws-s3-images-olimpica-stereo-bucket.s3.us-east-1.amazonaws.com%2Flogo_olimpica_stereo_179b80381a.webp&w=384&q=75
Radio Panamericana (Peru)|https://graph.facebook.com/NoticiasPanamericana/picture?width=200&height=200
Latina Bachata|https://bocir-prod-bucket.s3.eu-west-1.amazonaws.com/radios/latina/images/favicon.ico
Mega 96.3 Los Angeles|https://i.iheart.com/v3/re/assets.streams/6542c38fa019d6dc1648908c
LOS40|https://los40es00.epimg.net/estaticos/recursosgraficos/v1/img/app/los40_192.png
Cadena SER|https://cadenaser00.epimg.net/favicon.png
Cadena Dial|https://graph.facebook.com/cadenadial/picture?width=200&height=200
Radiolé|https://static.mytuner.mobi/media/tvos_radios/hp9JgkDT82.png
LOS40 Dance|https://los40es00.epimg.net/estaticos/recursosgraficos/v1/img/app/los40_192.png
LOS40 Classic|https://los40es00.epimg.net/estaticos/recursosgraficos/v1/img/app/los40_192.png
LOS40 Colombia|https://cdn-profiles.tunein.com/p1306541/images/logod.png
80 Éxitos|https://assets.laut.fm/51443b263d4b82dd4e7c24b811b8ddd7?t=_640x640
Hotmix Spain|https://cdn.hotmixradio.com/hotmix-spain-en-mp3.jpg
Energía Flamenca|https://axarquia.emisiononline.es/api/station/1/art/f749a55bc6c0fef98d8bf118-1677268114.jpg
Rock en Español (Mexico)|https://i.iheart.com/v3/re/new_assets/5bc5ed6ac7977ca1c9302285
Amor Solo Pop (Mexico)|https://i.iheart.com/v3/re/new_assets/6230ca02be123875849470cd
La 100 Buenos Aires|https://cdn-profiles.tunein.com/s6984/images/logod.jpg
Rock & Pop Buenos Aires|https://fmrockandpop.com/pwa/ios_192x192.png
Aspen 102.3 Buenos Aires|https://www.google.com/s2/favicons?sz=128&domain=fmaspen.com
Metro 95.1 Buenos Aires|https://www.google.com/s2/favicons?sz=128&domain=metro951.com
Caracol Radio (Colombia)|https://cdn-profiles.tunein.com/s175090/images/logod.jpg?t=639039082020000000
Photeo Ski, Powder & Après|https://photeo.fm/icons/icon-512.png
PartyHits Ballermann|https://www.rm.fm/favicon.ico
Radio Bollerwagen|https://www.ffn.de/fileadmin/ffn.de/musik/streams/bollerwagen.png
Antenne Tirol|https://www.antennetirol.at/apple-touch-icon.png
ORF Radio Tirol|https://www.google.com/s2/favicons?sz=128&domain=tirol.orf.at
Hitradio Ö3|https://tubestatic.orf.at/mojo/1_3/storyserver//tube/common/images/apple-icons/oe3.png
1A Schlager|https://www.1aradio.com/logos/1a-schlager_600x600.jpg
0N Schlager|https://www.0nradio.com/logos/0n-schlager_600x600.jpg
Schlagerradio.fm|https://www.rm.fm/favicon.ico
Best of Schlager|https://www.rm.fm/favicon.ico
Schlager Oldies|https://i.ibb.co/NNxSg2H/schlageroldies.jpg
Schlagerparadies|https://schlagerparadies.de/images/rsp_setup/apple-icon-180x180.png
Radio Schlagerpark|https://www.google.com/s2/favicons?sz=128&domain=schlagerpark.com
Radio Herzklang|https://static.mytuner.mobi/media/radios-150px/p5qCNFA7rU.png
Karneval|https://i.ibb.co/GHPKzgV/karneval.jpg
181.fm Christmas Swing|https://www.181.fm/favicon.ico
1A Weihnachten|https://www.1aradio.com/logos/1a-weihnachten_600x600.jpg
Christmas FM Non-stop|https://zip.wf/chfm.jpg
Christmas Schlager|https://www.rm.fm/favicon.ico
Christmas Soul & Jazz|https://g-tunes.app/radio/christmas-share.jpg
Ella Radio Christmas Jazz|https://cms.ella-radio.de/wp-content/uploads/2026/06/Ella-Christmas-Jazz_2500x2500.jpg
181.fm The Buzz|https://www.181.fm/favicon.ico
Absolute Radio|https://cdn.radoxo.com/images/gb/absolute-radio.webp?v=1789938245
Boom Radio|https://mmo.aiircdn.com/460/5fb3bb6151ee4.png
Capital London|https://cdn-profiles.tunein.com/s241396/images/logod.jpg
Capital UK|https://cdn-profiles.tunein.com/s241396/images/logod.jpg
Gold|https://www.mygoldmusic.co.uk/assets_v4r/gold/img/favicon-196x196.png
Greatest Hits Radio|https://media.bauerradio.com/image/upload/c_crop,g_custom/v1795791544/brand_manager/stations/lbjhr4l7tveyvuksz2tl.jpg
Heart London|https://www.heart.co.uk/assets_v4r/heart/img/favicon-196x196.png
Heart Love|https://www.globalplayer.com/assets/track-placeholders/heartlove.png
Heart Musicals|https://www.globalplayer.com/assets/track-placeholders/heartmusicals.png
Heart UK|https://www.heart.co.uk/assets_v4r/heart/img/favicon-196x196.png
Hits Radio UK|https://listenapi.planetradio.co.uk/cdn/logos/1-1/1200x1200/1054.jpg
Magic Radio|https://www.celsoazevedo.com/files/2025/magic.png
Nation Radio London|https://www.celsoazevedo.com/files/2026/nation-radio-london.png
Radio Swiss Pop|https://www.radioswisspop.ch/social-media/rsp-web.png
RTÉ 2FM|https://www.google.com/s2/favicons?sz=128&domain=rte.ie
Smooth UK|https://www.smoothradio.com/assets_v4r/smooth/img/favicon-196x196.png
Virgin Radio UK|https://cdn-profiles.tunein.com/s266113/images/logod.png
181.fm Awesome 80s|https://www.181.fm/favicon.ico
181.fm Great Oldies|https://www.181.fm/favicon.ico
181.fm Star 90s|https://www.181.fm/favicon.ico
Absolute Radio 70s|https://media.bauerradio.com/image/upload/c_crop,g_custom/v1700838307/brand_manager/stations/pjgrmcjrdjumldwqtomw.jpg
Absolute Radio 80s|https://cdn.radoxo.com/images/gb/absolute-radio.webp?v=1789938245
Absolute Radio 90s|https://media.bauerradio.com/image/upload/c_crop,g_custom/v1678796943/brand_manager/stations/ptydn13uvtcw7aa0t3cx.png
Heart 00s|https://www.heart.co.uk/assets_v4r/heart/img/favicon-196x196.png
Heart 10s|https://www.celsoazevedo.com/files/2026/heart-10s.png
Heart 70s|https://www.heart.co.uk/assets_v4r/heart/img/favicon-196x196.png
Heart 80s|https://www.heart.co.uk/assets_v4r/heart/img/favicon-196x196.png
Heart 90s|https://www.heart.co.uk/assets_v4r/heart/img/favicon-196x196.png
Radio X 00s|https://assets.radiox.co.uk/2024/36/radio-x-00s-1726064591-editorial-short-form-0.jpg
Radio X 90s|https://assets.radiox.co.uk/2024/36/radio-x-90s-1726064624-editorial-short-form-0.jpg
Smooth 70s|https://www.globalplayer.com/assets/track-placeholders/smooth70s.png
Smooth 80s|https://i.ibb.co/7gRQNcT/smooth80s.png
181.fm The Eagle|https://www.181.fm/favicon.ico
Absolute Classic Rock|https://media.bauerradio.com/image/upload/c_crop,g_custom/v1700838146/brand_manager/stations/rk7ac6j9kepghlqvk1ny.jpg
Classic Rock Florida|https://image.live365.com/download/d8323ebb-4c8f-4f5f-bc8f-cd03fea2aa75.png/400/image.webp
Kerrang! Radio|https://media.bauerradio.com/image/upload/c_crop,g_custom/v1615547869/brand_manager/stations/esa3gposx3s6sa52ud8n.jpg
KEXP Seattle|https://www.google.com/s2/favicons?sz=128&domain=kexp.org
Planet Rock|https://media.bauerradio.com/image/upload/c_crop,g_custom/v1700838934/brand_manager/stations/idtnhwqk30qkvbvqmeaz.jpg
Radio Paradise Rock|https://radioparadise.com/apple-touch-icon.png
Radio X Classic Rock|https://www.radiox.co.uk/assets_v4r/xfm/img/favicon-196x196.png
Radio X|https://www.radiox.co.uk/assets_v4r/xfm/img/favicon-196x196.png
Rock Antenne Classic|https://www.rockantenne.de/logos/station-rock-antenne/apple-touch-icon.png
Rock Antenne Heavy Metal|https://www.rockantenne.de/logos/station-rock-antenne/apple-touch-icon.png
Rock Antenne|https://www.rockantenne.de/logos/station-rock-antenne/apple-touch-icon.png
Virgin Radio Rock 70|https://www.virginradio.it/wp-content/themes/virgin-radio-theme/public/images/VRG-symbol-footer.066739.png
Afterhours FM|https://www.google.com/s2/favicons?sz=128&domain=ah.fm
Capital Dance|https://www.capitaldance.com/assets_v4r/capitaldance/img/favicon-196x196.png
Deep House Radio|https://www.dancemusic.ro/dancemusic-favicon.png
Heart Dance|https://www.heart.co.uk/assets_v4r/heart/img/favicon-196x196.png
House Nation UK|https://static.mytuner.mobi/media/tvos_radios/aWa7xGKfBh.jpg
KISS Xtra|https://www.celsoazevedo.com/files/2026/kiss-xtra.png
KISSTORY|https://www.celsoazevedo.com/files/2026/kisstory.png
Kool FM|https://www.google.com/s2/favicons?sz=128&domain=rinse.fm
Mixadance FM|https://www.mixadance.fm/apple-touch-icon.png
Nightride FM|https://f4.bcbits.com/img/0021204033_20.jpg
Radio FG|https://play-lh.googleusercontent.com/EkigAkEtsnvSZgXUXgY4eFsBcLgKo9KKloDC784c-QuF25wHe0wOpP2TgqVBUN_4Zbp5QUXhbIFNbaqD5ho_8Q=w240-h480
Rinse FM|https://www.google.com/s2/favicons?sz=128&domain=rinse.fm
Technolovers Melodic House|https://i.ibb.co/B4R6kNj/Electrohouse-tl.jpg
181.fm The Breeze|https://www.181.fm/favicon.ico
Ambient Sleeping Pill|https://ambientsleepingpill.com/wp-content/uploads/cropped-asp-small-logo-512-trans-192x192.png
Capital Chill|https://cdn-profiles.tunein.com/s241396/images/logod.jpg
Chillout Antenne|https://www.google.com/s2/favicons?sz=128&domain=chillout.de
Chilltrax|https://www.chilltrax.com/images/apple-icon-120x120.png
Ibiza Chillout Lounge|https://i.ibb.co/jPkfdprq/rb-Ibiza.png
Lounge FM|https://cdn.radoxo.com/images/ukraine/lounge-fm-chill-out.webp
Radio Paradise Mellow|https://radioparadise.com/apple-touch-icon.png
Radio Paradise Serenity|https://radioparadise.com/apple-touch-icon.png
Smooth Chill|https://www.smoothradio.com/assets_v4r/smooth/img/favicon-196x196.png
Smooth Relax|https://i.ibb.co/gb1pQJc/smoothrelax.png
181.fm Classical Guitar|https://www.181.fm/favicon.ico
ABC Classic|https://live-production.wcms.abc-cdn.net.au/1613925515143520dff362b9f5bdf0cf
Classic FM Calm|https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/bd/a7/bf/bda7bf4f-16e9-6b60-0d87-a39d432b505e/AppIcon-1x_U007emarketing-0-7-0-85-220.png/492x0w.webp
Classic FM Movies|https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/bd/a7/bf/bda7bf4f-16e9-6b60-0d87-a39d432b505e/AppIcon-1x_U007emarketing-0-7-0-85-220.png/492x0w.webp
Classic FM|https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/bd/a7/bf/bda7bf4f-16e9-6b60-0d87-a39d432b505e/AppIcon-1x_U007emarketing-0-7-0-85-220.png/492x0w.webp
Classical KUSC|https://www.google.com/s2/favicons?sz=128&domain=kusc.org
Radio Swiss Classic|https://www.radioswissclassic.ch/social-media/rsc-web.png
Venice Classic Radio|https://veniceclassicradio.eu/wp-content/uploads/2026/05/cropped-logo_VCR-MAIN-_square-white-1-192x192.png
WQXR New York|https://www.google.com/s2/favicons?sz=128&domain=wqxr.org
YourClassical Peaceful Piano|https://img.apmcdn.org/1c913ad25eb3d0eebfda08e6ee2f3f4034346dad/square/a79a44-20210225-peaceful-piano-webp400.webp
181.fm Soul|https://www.181.fm/favicon.ico
Funk the Planet|https://oetpai.fra1.digitaloceanspaces.com/new_images/onestop_60653111.png
Funky Radio|https://funky.radio/wp-content/uploads/2024/05/funky.radio_logo_300x300.webp
Jazz Radio Funk|https://www.jazzradio.fr/apple-touch-icon-120x120.png
Mi-Soul|https://www.google.com/s2/favicons?sz=128&domain=mi-soul.com
Radio Meuh|https://www.radiomeuh.com/android-icon-192x192.png
Smooth Soul|https://www.smoothradio.com/assets_v4r/smooth/img/favicon-196x196.png
Solar Radio|https://www.google.com/s2/favicons?sz=128&domain=solarradio.com
Soul Radio|https://static-media.streema.com/media/cache/cf/d9/cfd9303c27dd71c35a2370766d4d1309.jpg
Starpoint Radio|https://play-lh.googleusercontent.com/McvM92BB2Yb6yi3YOAp-BxLz9pAmpLE6U0pPSOiOklBy5bxKIwIZLzIf5HdCZ6cqmTPvfB3dA3mRyGCRMYuX9g
181.fm Old School|https://www.181.fm/favicon.ico
Capital XTRA Reloaded|https://www.globalplayer.com/assets/track-placeholders/capitalxtrareloaded.jpg
Capital XTRA|https://www.globalplayer.com/assets/track-placeholders/capitalxtra.jpg
Hot 108 Jamz|https://www.google.com/s2/favicons?sz=128&domain=powerhitz.com
Hot 97 New York|https://www.hot97.com/wp-content/uploads/sites/2/2024/03/cropped-hot97-site-icon.png?w=180
Power 106 Los Angeles|https://upload.wikimedia.org/wikipedia/en/8/81/KPWR_Los_Angeles_Power_106_FM_logo.jpg
181.fm Reggae Roots|https://www.181.fm/favicon.ico
Joint Radio Reggae|https://jointil.com/broadcast/images/joint.radio350X350.png
VDub Radio|https://www.google.com/s2/favicons?sz=128&domain=vdubradio.com
181.fm 90s Country|https://www.181.fm/favicon.ico
181.fm Highway 181|https://www.181.fm/favicon.ico
181.fm Kickin' Country|https://www.181.fm/favicon.ico
Celtic Music Radio|https://www.celticmusicradio.net/wp-content/uploads/2021/03/cropped-CMR-Logo-New-Ross-New-again-morse-correct.jpg
Folk Alley|https://folkalley-wp-assets.s3.us-west-2.amazonaws.com/wp-content/uploads/2021/07/07130534/cropped-fa-fav-192x192.jpg
Smooth Country|https://www.smoothradio.com/assets_v4r/smooth/img/favicon-196x196.png
KCRW Eclectic 24|https://www.google.com/s2/favicons?sz=128&domain=kcrw.com
NTS Radio 1|https://www.nts.live/apple-touch-icon.png?v=47re43rrzb
Radio Italia|https://www.google.com/s2/favicons?sz=128&domain=radioitalia.it
Radio Paradise Global|https://radioparadise.com/apple-touch-icon.png
Radio Paradise|https://radioparadise.com/apple-touch-icon.png
Resonance FM|https://www.google.com/s2/favicons?sz=128&domain=resonancefm.com
RTÉ Raidió na Gaeltachta|https://www.google.com/s2/favicons?sz=128&domain=rte.ie
The Current|https://www.thecurrent.org/images/the-current-default-social-image.png
Worldwide FM|https://www.google.com/s2/favicons?sz=128&domain=worldwidefm.net
Bloomberg Radio|https://www.bloombergradio.com/content/plugins/bloomberg-favicon/dist/img/amber-120x120.png
LBC News|https://herald.musicradio.com/media/02a3caa1-dacf-47b1-ad54-c10728b66cd9.png
LBC|https://herald.musicradio.com/media/02a3caa1-dacf-47b1-ad54-c10728b66cd9.png
RTÉ Radio 1|https://www.google.com/s2/favicons?sz=128&domain=rte.ie
Times Radio|https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmcsFprqkbGA0cVQaLMAmuvIwoa3qtMDesD-M0mhqt-Q&s
1BTN Brighton|https://www.google.com/s2/favicons?sz=128&domain=1btn.fm
Afro House|https://i.ibb.co/gbM5ns1q/Afro-House.png
Chillhouse Live|https://chillhouse-live.com/chillhouse-radio-logo.png
Deep Mix Radio|https://www.google.com/s2/favicons?sz=128&domain=deepmix.net
FG Defected|https://medias.lesindesradios.fr/t:app(web)/t:r(KPTR1PsNbN)/fit-in/300x2000/filters:format(webp)/radios/radiofg/radiostream/6io6o5ta7u/vignette_FB4xB2Ld6l.jpeg
Graba Radio Ibiza|https://cdn-profiles.tunein.com/s269847/images/logod.jpg
Ibiza.fm|https://ibiza.fm/img/logo_ibizadotfm_directory.png
Ibiza X Radio|https://www.google.com/s2/favicons?sz=128&domain=ibizaxradio.com
NTS 4 To The Floor|https://www.nts.live/apple-touch-icon.png?v=47re43rrzb
Pescobar Radio|https://image.radioking.io/radios/701141/logo/6451afd2-e9e2-4738-a826-eea1b1ba0585.jpeg
PlayFM Dublin|https://www.google.com/s2/favicons?sz=128&domain=playfmdublin.com
RauteMusik House|https://www.rm.fm/favicon.ico
Technolovers Deep House|https://i.ibb.co/Y7PzyGxb/Deep-House-TL.png
Technolovers Electro House|https://i.ibb.co/B4R6kNj/Electrohouse-tl.jpg
United Music Progressive House|https://static2.mytuner.mobi/media/tvos_radios/413/-067-united-music-progressive-house.11ddb2c2.png
We Get Lifted Radio|https://www.google.com/s2/favicons?sz=128&domain=wegetliftedradio.com
Dub Ninja|https://dub.ninja/icon-512.png
EILO Hard Techno|https://www.google.com/s2/favicons?sz=128&domain=eilo.org
FG Mix Melodic|https://bocir-medias-prod.s3.fr-par.scw.cloud/radios/radiofg/radiostream/zXBoAmpxqQ/vignette_a9k4pImrvy.jpeg
FG Underground|https://www.lawebradio.com/news/wp-content/uploads/2017/10/ima2-fgradio-undrgrnd-102017.jpg
FluxFM Techno Underground|https://fluxmusic.cdn.radiosphere.io/images/84bd1f17-aec2-451f-bb1b-55bf741b95cb?type=medium
Hypertechno|https://i.ibb.co/JRb5Cj0K/Hypertechno.png
NTS Labyrinth|https://www.nts.live/apple-touch-icon.png?v=47re43rrzb
RauteMusik Techno|https://www.rm.fm/favicon.ico
re:union Radio|https://reunion-radio.com/app-icons/icon-512.png
ROminimal Radio|https://rominimal.club/images/logo.png
TechnoBase.FM|https://cdn.onlineradiobox.com/img/l/0/32040.v12.png
Technolovers Minimal|https://i.ibb.co/LncDTYz/MINIMAL-TL.jpg
Technolovers Rave|https://i.ibb.co/Qj64JNTn/Technolovers-vorlage-2500px-2027.png
Technolovers Techno|https://i.ibb.co/ScwBQ49/TECHNO-TL.jpg
The Void|https://thevoidrad.io/favicon.ico
UZIC Techno Minimal|https://www.google.com/s2/favicons?sz=128&domain=uzic.ch`;
