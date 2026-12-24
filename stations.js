// One line per station: name|address. Shortcuts: G Global, E 181.fm, P Radio Paradise, B BBC (pool/name/rate)
const STATIONS = `#BBC
BBC Radio 1|B01505109/bbc_radio_one/320000
BBC Radio 1Xtra|B92079267/bbc_1xtra/320000
BBC Radio 2|B74208725/bbc_radio_two/128000
BBC Radio 3|B23461179/bbc_radio_three/128000
BBC Radio 3 Unwind|B30624046/bbc_radio_three_unwind/320000
BBC Radio 4|B55057080/bbc_radio_fourfm/128000
BBC Radio 4 Extra|B26173715/bbc_radio_four_extra/128000
BBC Radio 5 Live|B89021708/bbc_radio_five_live/320000
BBC Radio 6 Music|B81827798/bbc_6music/320000
BBC Asian Network|B22108647/bbc_asian_network/320000
BBC Radio Humberside|B43379345/bbc_radio_humberside/320000
BBC World Service|https://stream.live.vc.bbcmedia.co.uk/bbc_world_service
#Hull & Yorkshire
Hull's 107FM|https://hkradio.radioca.st/live
Nation Radio Hull & East Yorkshire|https://listen-nation.sharp-stream.com/hull.mp3
Capital Yorkshire East|GCapitalYorkshireEastMP3
Heart Yorkshire|GHeartYorkshireMP3
#Jazz & blues
0N Jazz|https://0n-jazz.radionetz.de/0n-jazz.mp3
0N Smooth Jazz|https://0n-smoothjazz.radionetz.de/0n-smoothjazz.mp3
181.fm BeBop|E181-bebop
1st Greek Jazz Radio|https://stream.newageradio.gr/listen/jazz/radio.aac
Blues Radio|https://i4.streams.ovh/sc/bluesrad/stream
Ella Radio Bebop|https://stream.ella-radio.de/ella-bebop/mp3-192/
Ella Radio Latin Jazz|https://stream.ella-radio.de/ella-latin-jazz/mp3-192/
Exclusively Ella Fitzgerald|https://2.mystreaming.net/er/ellafitzgerald/icecast.audio
Exclusively Frank Sinatra|https://2.mystreaming.net/er/franksinatra/icecast.audio
Jazz FM|https://stream-al.hellorayo.co.uk/jazzhigh.aac?direct=true&aw_0_1st.skey=1602676850
Jazz Radio Blues|https://jazzblues.ice.infomaniak.ch/jazzblues-high.mp3
Jazz Radio Fusion|https://jazz-radio-fusion.ice.infomaniak.ch/jazz-radio-fusion.mp3
Jazz Radio Jazz & Classique|https://jazz-wr17.ice.infomaniak.ch/jazz-wr17-128.mp3
Jazz Radio|https://jazzradio.ice.infomaniak.ch/jazzradio-high.aac
Jazz24|https://knkx-live-a.edge.audiocdn.com/6285_256k
KJazz Bebop Channel|https://streaming.live365.com/a45189_2
KracRadio Jazz|https://stream.kracradio.com/listen/jazz/radio.mp3
Nostalgie Jazz|https://stream.rcs.revma.com/5t0ewz43ehuvv
Piano Jazz Lounge|https://0nlineradio.radioho.st/lounge-piano-jazz-bar
Podjazz Radio|https://radio.podjazz.net/listen/podjazz_radio/radio.mp3
Radio Swiss Jazz|https://stream.srg-ssr.ch/m/rsj/mp3_128
Smooth Jazz Florida|https://streaming.live365.com/a57422
SmoothJazz.com|https://smoothjazz.cdnstream1.com/2585_128.mp3
Splash Jazz|https://ais-sa2.cdnstream1.com/2346_128.mp3
TSF Jazz|https://tsfjazz.ice.infomaniak.ch/tsfjazz-high.mp3
WBGO Newark|https://ais-sa8.cdnstream1.com/3629_128.mp3
WWOZ New Orleans|https://wwoz-sc.streamguys1.com/wwozhd2-hi
#Salsa & Latin
La Salsa Cubana|https://stream.zeno.fm/uf2r0d5ny39uv
La Salsa Maestra (Peru)|https://stream.zeno.fm/c1skkw28pfeuv
Salsa Magistral (Colombia)|https://cloud8.vsgtech.co/8004/stream
Colombia Salsa Dura|https://play10.tikast.com/proxy/colsalsadura?mp=/stream
Salsa y Más Cali|https://stream.zeno.fm/42w3pfn7pzzuv
Radio Salsa Peru|https://stream.zeno.fm/f19941g3teruv
SalsaViva|https://streaming.live365.com/a37497
Caracas Salsa Romántica|https://stream.zeno.fm/ftly191pojttv
Latina Stereo Medellín|https://stream.latinastereo.com/proxy/latina/stream
Olímpica Stereo Cali|https://playerservices.streamtheworld.com/api/livestream-redirect/OLP_CALI.mp3
Olímpica Stereo Medellín|https://playerservices.streamtheworld.com/api/livestream-redirect/OLP_MEDELLINAAC.aac
Radio Campesina Cubana|https://stream.laut.fm/radiocampesinacubana
Radio Panamericana (Peru)|https://mdstrm.com/audio/6598b62dded1380470f4e539/icecast.audio
Latina Bachata|https://latinabachata.ice.infomaniak.ch/latinabachata.mp3
Bachata FM|https://stream.zeno.fm/4nky4dtvqp8uv
Amor 93.1 New York|https://liveaudio.lamusica.com/NY_WPAT_icy
Mega 96.3 Los Angeles|https://liveaudio.lamusica.com/LA_KXOL_icy
Top Salsa Radio|https://radio.dominiserver.com/proxy/topsalsaradio?mp=/stream
#Spanish language
LOS40|https://playerservices.streamtheworld.com/api/livestream-redirect/LOS40.mp3
Cadena SER|https://playerservices.streamtheworld.com/api/livestream-redirect/CADENASER.mp3
Cadena Dial|https://playerservices.streamtheworld.com/api/livestream-redirect/CADENADIAL.mp3
Radiolé|https://playerservices.streamtheworld.com/api/livestream-redirect/RADIOLE.mp3
LOS40 Dance|https://playerservices.streamtheworld.com/api/livestream-redirect/LOS40_DANCE.mp3
LOS40 Classic|https://playerservices.streamtheworld.com/api/livestream-redirect/LOS40_CLASSIC.mp3
LOS40 Colombia|https://playerservices.streamtheworld.com/api/livestream-redirect/LOS40_COLOMBIAAAC.aac
80 Éxitos|https://80sexitos.stream.laut.fm/80sexitos
Hotmix Spain|https://streaming.hotmixradio.com/hotmix-spain-en-mp3
Energía Flamenca|https://axarquia.emisiononline.es/radio/8020/radio.mp3
Flamenco FM|https://sonic.mediatelekom.net/8534/;
Radio Ketama (flamenco)|https://a13.asurahosting.com/listen/radio_ketama/radio.mp3
Rock en Español (Mexico)|https://playerservices.streamtheworld.com/api/livestream-redirect/ACIR20_s01AAC.aac
Amor Solo Pop (Mexico)|https://playerservices.streamtheworld.com/api/livestream-redirect/ACIR03_s01AAC.aac
La 100 Buenos Aires|https://playerservices.streamtheworld.com/api/livestream-redirect/FM999_56.mp3
Rock & Pop Buenos Aires|https://playerservices.streamtheworld.com/api/livestream-redirect/ROCKANDPOPAAC.aac
Aspen 102.3 Buenos Aires|https://playerservices.streamtheworld.com/api/livestream-redirect/ASPEN.mp3
Metro 95.1 Buenos Aires|https://playerservices.streamtheworld.com/api/livestream-redirect/METRO.mp3
Caracol Radio (Colombia)|https://playerservices.streamtheworld.com/api/livestream-redirect/CARACOL_RADIOAAC.aac
Radioacktiva Bogotá|https://playerservices.streamtheworld.com/api/livestream-redirect/RADIO_ACTIVAAAC.aac
#Après-ski & Schlager
Party & Apresski|https://partyundapresski.stream.laut.fm/partyundapresski
Photeo Ski, Powder & Après|https://photeo.fm/api/stream/photeo-ski.mp3
PartyHits Ballermann|https://partyhits-high.rautemusik.fm/
Radio Bollerwagen|https://stream.ffn.de/radiobollerwagen/mp3-192
Radio U1 Tirol|https://live.u1-radio.at/
Antenne Tirol|https://frontend.streamonkey.net/anttirol-live
ORF Radio Tirol|https://orf-live.ors-shoutcast.at/tir-q2a
Hitradio Ö3|https://orf-live.ors-shoutcast.at/oe3-q2a
Partyschlager|https://stream.laut.fm/partyschlager
1A Schlager|https://1a-schlager.radionetz.de/1a-schlager.mp3
0N Schlager|https://0n-schlager.radionetz.de/0n-schlager.mp3
Schlagerradio.fm|https://schlager-high.rautemusik.fm/
Best of Schlager|https://best-of-schlager-high.rautemusik.fm/
Schlager Oldies|https://schlager-oldies-high.rautemusik.fm/
Schlagerparadies|https://webstream.schlagerparadies.de/schlager30842
Radio Schlagerpark|https://radio.schlagerpark.com/
Radio Herzklang|https://schwany.streampanel.cloud/8-herzklang
Karneval|https://karneval-high.rautemusik.fm/
#Christmas
181.fm Christmas Swing|E181-xswing
1A Weihnachten|https://1a-weihnachten.radionetz.de/1a-weihnachten.mp3
Christmas FM Non-stop|https://xmas-node1.zip.wf/live.aac
Christmas Schlager|https://christmas-schlager-high.rautemusik.fm/
Christmas Soul & Jazz|https://radio.g-tunes.app/christmas.mp3
Ella Radio Christmas Jazz|https://stream.ella-radio.de/ella-christmas-jazz/mp3-192
#Pop & chart
181.fm The Buzz|E181-buzz
Absolute Radio|https://stream-ar.hellorayo.co.uk/absoluteradio.aac?direct=true&aw_0_1st.skey=1602676850
Boom Radio|https://listen-boomradio.sharp-stream.com/65_boom_radio_live_128
Capital London|GCapitalMP3
Capital UK|GCapitalUKMP3
Gold|GGoldMP3
Greatest Hits Radio|https://stream-mz.hellorayo.co.uk/net2national.mp3?direct=true&aw_0_1st.skey=1602676850
Heart London|GHeartLondonMP3
Heart Love|GHeartLoveMP3
Heart Musicals|GHeartMusicalsMP3
Heart UK|GHeartUKMP3
Hits Radio UK|https://stream-al.hellorayo.co.uk/key.aac?direct=true&aw_0_1st.skey=1602676850
Magic Radio|https://stream-mz.hellorayo.co.uk/magicnational.mp3?direct=true&aw_0_1st.skey=1602676850
Nation Radio London|https://listen-nation.sharp-stream.com/thamesradio.mp3
Radio Swiss Pop|https://livestreaming-node-2.srg-ssr.ch/srgssr/rsp/mp3/128
RTÉ 2FM|https://liveaudio.rte.ie/hls-radio/2fm/chunklist.m3u8
Smooth UK|GSmoothUKMP3
Virgin Radio UK|https://virgin.live.stream.broadcasting.news/stream
#Decades
181.fm Awesome 80s|E181-awesome80s
181.fm Great Oldies|E181-greatoldies
181.fm Star 90s|E181-star90s
Absolute Radio 70s|https://stream-ar.hellorayo.co.uk/absolute70shigh.aac?direct=true&aw_0_1st.skey=1602676850
Absolute Radio 80s|https://stream-ar.hellorayo.co.uk/absolute80shigh.aac?direct=true&aw_0_1st.skey=1602676850
Absolute Radio 90s|https://stream-ar.hellorayo.co.uk/absolute90shigh.aac?direct=true&aw_0_1st.skey=1602676850
Heart 00s|GHeart00sMP3
Heart 10s|GHeart10sMP3
Heart 70s|GHeart70sMP3
Heart 80s|GHeart80sMP3
Heart 90s|GHeart90sMP3
Radio X 00s|GRadioX00sMP3
Radio X 90s|GRadioX90sMP3
Smooth 70s|GSmooth70sMP3
Smooth 80s|GSmooth80sMP3
#Rock & metal
181.fm The Eagle|E181-eagle
Absolute Classic Rock|https://stream-ar.hellorayo.co.uk/absoluteclassicrock.aac?direct=true&aw_0_1st.skey=1602676850
Classic Rock Florida|https://streaming.live365.com/a06375
Kerrang! Radio|https://stream-al.hellorayo.co.uk/kerrang.mp3?direct=true&aw_0_1st.skey=1602676850
KEXP Seattle|https://kexp.streamguys1.com/kexp160.aac
Planet Rock|https://stream-mz.hellorayo.co.uk/planetrock.mp3?direct=true&aw_0_1st.skey=1602676850
Radio Paradise Rock|Prock-128
Radio X Classic Rock|GRadioXClassicRockMP3
Radio X|GRadioXUKMP3
Rock Antenne Classic|https://stream.rockantenne.de/classic-perlen/stream/mp3
Rock Antenne Heavy Metal|https://stream.rockantenne.de/heavy-metal/stream/aacp
Rock Antenne|https://stream.rockantenne.de/rockantenne/stream/mp3
Virgin Radio Rock 70|https://icy.unitedradio.it/VirginRock70.mp3
#House
1BTN Brighton|https://edge.clrmedia.co.uk/obfm_mp3
Afro House|https://0nlineradio.radioho.st/technolovers-afro-house
Chillhouse Live|https://stream.chillhouse-live.com/live
Deep House Radio|https://home.radionrg.com/hls/deephouse/live.m3u8
Deep Mix Radio|https://stream-new.deepmix.net/deep-mix-radio-320.mp3
FG Defected|https://stream.rcs.revma.com/423ppf862quvv.mp3
Graba Radio Ibiza|https://radio.grabamusic.com/gmr-hd
House Nation UK|https://streaming.radio.co/s06bd9d805/listen
Ibiza X Radio|https://stream.radiojar.com/p1f2vpv37reuv
Ibiza.fm|https://streaming.radiostreamlive.com/ibizafm
NTS 4 To The Floor|https://stream-mixtape-geo.ntslive.net/mixtape5
Pescobar Radio|https://listen.radioking.com/radio/701141/stream/766385
PlayFM Dublin|https://stream.playfmdublin.com/radio192.mp3
RauteMusik House|https://house-high.rautemusik.fm/
Technolovers Deep House|https://stream.technolovers.fm/deep-house
Technolovers Electro House|https://stream.technolovers.fm/electro-house
Technolovers Melodic House|https://stream.technolovers.fm/melodic-house-techno
United Music Progressive House|https://icy.unitedradio.it/um067.mp3
We Get Lifted Radio|https://s3.radio.co/sa80d22794/listen
#Techno
1000 Techno|https://1000techno.stream.laut.fm/1000techno
Dub Ninja|https://dub.ninja/live.mp3
EILO Hard Techno|https://eilo.org/streamer.php?ch=hard
FG Mix Melodic|https://stream.rcs.revma.com/h0n0zbh1t7uvv
FG Underground|https://radiofg.impek.com/ufg.mp3
FluxFM Techno Underground|https://fluxmusic.api.radiosphere.io/channels/techno-underground/stream.mp3?quality=1
Hypertechno|https://0nlineradio.radioho.st/technolovers-hypertechno
NTS Labyrinth|https://stream-mixtape-geo.ntslive.net/mixtape31
RauteMusik Techno|https://streams.rautemusik.fm/techno/mp3-192
re:union Radio|https://radio.reunion-radio.com/listen/reunion_radio/radio.mp3
Remember VIP Techno|https://stream-153.zeno.fm/xilwjn4t17qvv
ROminimal Radio|https://r4.rominimal.club/listen/rominimal.club/radio2.m4a
TechnoBase.FM|https://listener3.mp3.tb-group.fm/tb.mp3
Technolovers Minimal|https://stream.technolovers.fm/minimal
Technolovers Rave|https://stream.technolovers.fm/technolovers-rave/mp3-192
Technolovers Techno|https://stream.technolovers.fm/techno
The Void|https://thevoidrad.io/stream320
Trancetechnic Radio|https://s11.ssl-stream.com/ssl/trancete?mp=/stream
UZIC Techno Minimal|https://uzic.ice.infomaniak.ch/uzic-128.aac
#Dance & electronic
Afterhours FM|https://us.ah.fm/live
Capital Dance|https://icecast.thisisdax.com/CapitalDanceMP3
Dance Wave Radio|https://stream.laut.fm/dance-wave-radio
Heart Dance|GHeartDanceMP3
KISS Xtra|https://live-bauerkiss.sharp-stream.com/kissfresh.mp3?direct=true&aw_0_1st.skey=1602676850
KISSTORY|https://live-bauerkiss.sharp-stream.com/kisstory.mp3?direct=true&aw_0_1st.skey=1602676850
Kool FM|https://admin.stream.rinse.fm/proxy/kool/stream
Mixadance FM|https://stream.mixadance.fm/mixadance
Nightride FM|https://stream.nightride.fm/nightride.mp3
Radio FG|https://radiofg.impek.com/fg
Rinse FM|https://admin.stream.rinse.fm/proxy/rinse_uk/stream
#Chill & ambient
181.fm The Breeze|E181-breeze
Ambient Sleeping Pill|https://radio.stereoscenic.com/asp-h
Capital Chill|GCapitalChillMP3
Chillout Antenne|https://stream.chillout.de/chillout/stream/aacp
Chilltrax|https://streamssl.chilltrax.com/
Ibiza Chillout Lounge|https://0nlineradio.radioho.st/lounge-ibiza-chillout-lounge
Lounge FM|https://cast.mediaonline.net.ua/loungefm320
Nature Radio Sleep|https://az1.mediacp.eu/listen/natureradiosleep/radio.mp3
Radio Paradise Mellow|Pmellow-128
Radio Paradise Serenity|Pserenity
Smooth Chill|GChillMP3
Smooth Relax|GSmoothRelaxMP3
#Classical
181.fm Classical Guitar|E181-classicalguitar
ABC Classic|https://streaming.abc-cdn.net.au/audio/hls/classicfmnsw.m3u8?source=web
Classic FM Calm|GClassicFMCalmMP3
Classic FM Movies|GClassicFMMoviesMP3
Classic FM|GClassicFMMP3
Classical KUSC|https://playerservices.streamtheworld.com/api/livestream-redirect/KUSCAAC64.aac
Radio Swiss Classic|https://stream.srg-ssr.ch/m/rsc_de/aacp_96
Venice Classic Radio|https://de2.streamingpulse.com/stream/vcr
WQXR New York|https://stream.wqxr.org/wqxr-web
YourClassical Peaceful Piano|https://peacefulpiano.stream.publicradio.org/peacefulpiano.aac
#Soul, funk & disco
181.fm Soul|E181-soul
Funk the Planet|https://streaming.live365.com/a01484
Funky Radio|https://funkyradio.streamingmedia.it/play.mp3
Jazz Radio Funk|https://jazz-wr06.ice.infomaniak.ch/jazz-wr06-128.mp3
Mi-Soul|https://listen-misoul.sharp-stream.com/462_mi_soul_128_mp3
Radio Meuh|https://radiomeuh2.ice.infomaniak.ch/radiomeuh2-128.mp3
Smooth Soul|GSmoothSoulMP3
Solar Radio|https://msmn2.co/proxy/mp3high11/stream
Soul Radio|https://listen.soulradio.eu/eu
Starpoint Radio|https://stream2.hippynet.co.uk/stream/starpointradiohigh
#Hip hop & R&B
181.fm Old School|E181-oldschool
Capital XTRA Reloaded|GCapitalXTRAReloadedMP3
Capital XTRA|GCapitalXTRANationalMP3
Hot 108 Jamz|https://live.powerhitz.com/hot108
Hot 97 New York|https://18313.live.streamtheworld.com/WQHTFMAAC.aac
Power 106 Los Angeles|https://14943.live.streamtheworld.com/KPWRAAC.aac
#Reggae & ska
181.fm Reggae Roots|E181-reggae
Joint Radio Reggae|https://jointil.com/stream-reggae
Mountain Reggae Radio|https://mountainreggaeradio.stream.laut.fm/mountainreggaeradio
Tonic Ska Radio|https://eu10.fastcast4u.com/tonicska
VDub Radio|https://s2.radio.co/s6fb3318ac/listen
#Country & folk
181.fm 90s Country|E181-90scountry
181.fm Highway 181|E181-highway
181.fm Kickin' Country|E181-kickincountry
Celtic Music Radio|https://uksoutha.streaming.broadcast.radio/celtic
Folk Alley|https://freshgrass.streamguys1.com/folkalley-128mp3
Smooth Country|https://media-ice.musicradio.com/SmoothCountryMP3
#World & eclectic
KCRW Eclectic 24|https://streams.kcrw.com/e24_mp3
NTS Radio 1|https://stream-relay-geo.ntslive.net/stream
Radio Italia|https://radioitaliasmi.akamaized.net/hls/live/2093120/RISMI/master.m3u8
Radio Nova Paris|https://25453.live.streamtheworld.com/RADIO_NOVAAAC_H.aac
Radio Paradise Global|Pglobal-128
Radio Paradise|Pmp3-192
Resonance FM|https://stream.resonance.fm/resonance
RTÉ Raidió na Gaeltachta|https://25553.live.streamtheworld.com/RTE_RAIDIO_NA_GAELTACHTA.mp3
The Current|https://current.stream.publicradio.org/current.mp3
Worldwide FM|https://worldwide-fm.radiocult.fm/stream
#News & talk
Bloomberg Radio|https://tunein.cdnstream1.com/3521_96.mp3
LBC News|GLBCNewsUK
LBC|GLBCUKMP3
RTÉ Radio 1|https://liveaudio.rte.ie/hls-radio/radio1/chunklist.m3u8
talkSPORT 2|https://talksport.live.stream.broadcasting.news/stream2
Times Radio|https://timesradio.wireless.radio/stream`;
