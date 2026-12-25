// ---- Finaller: kâğıtta verilenler, devreler ve görevler ----
// Bu blok sayfa-uret.py ile code.html'deki "// FINALLER" işaretinin yerine konur; burada düzenle.

const GF2018 = `SysCtlClockSet(SYSCTL_SYSDIV_5|SYSCTL_USE_PLL|SYSCTL_XTAL_16MHZ|SYSCTL_OSC_MAIN);
SysCtlClockGet();   // saatin değerini alan fonksiyon
SysCtlADCSpeedSet(SYSCTL_ADCSPEED_250KSPS);
SysCtlPeripheralEnable(SYSCTL_PERIPH_UART0);   SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOA);
SysCtlPeripheralEnable(SYSCTL_PERIPH_ADC0);    SysCtlPeripheralEnable(SYSCTL_PERIPH_TIMER0);
GPIOPinConfigure(GPIO_PA0_U0RX);   GPIOPinConfigure(GPIO_PA1_U0TX);
UARTCharsAvail(UART0_BASE)   UARTCharPut(UART0_BASE,data)   UARTCharGet(UART0_BASE)
UARTConfigSetExpClk(UART0_BASE, SysCtlClockGet(), 115200,
      (UART_CONFIG_WLEN_8 | UART_CONFIG_STOP_ONE | UART_CONFIG_PAR_NONE));

void GPIOPadConfigSet(unsigned long ulPort, unsigned char ucPins, unsigned long ulStrength, unsigned long ulPinType)
void GPIOPinIntClear(unsigned long ulPort, unsigned char ucPins)
long GPIOPinIntStatus(unsigned long ulPort, tBoolean bMasked)
long GPIOPinRead(unsigned long ulPort, unsigned char ucPins)
void GPIOPinWrite(unsigned long ulPort, unsigned char ucPins, unsigned char ucVal)
void GPIOPinTypeADC(unsigned long ulPort, unsigned char ucPins)
void GPIOPinTypeUART(unsigned long ulPort, unsigned char ucPins)
void GPIOPinTypeGPIOInput(unsigned long ulPort, unsigned char ucPins)
void GPIOPinTypeGPIOOutput(unsigned long ulPort, unsigned char ucPins)
void GPIOPortIntRegister(unsigned long ulPort, void (*pfnIntHandler)(void))
GPIO_STRENGTH_8MA   GPIO_PIN_TYPE_STD_WPU   GPIO_PIN_TYPE_STD_WPD

void ADCIntClear(unsigned long ulBase, unsigned long ulSequenceNum)
void ADCIntDisable / ADCIntEnable(unsigned long ulBase, unsigned long ulSequenceNum)
void ADCIntRegister(unsigned long ulBase, unsigned long ulSequenceNum, void (*pfnHandler)(void))
unsigned long ADCIntStatus(unsigned long ulBase, unsigned long ulSequenceNum, tBoolean bMasked)
void ADCProcessorTrigger(unsigned long ulBase, unsigned long ulSequenceNum)
void ADCSequenceConfigure(unsigned long ulBase, unsigned long ulSequenceNum, unsigned long ulTrigger, unsigned long ulPriority)
void ADCSequenceStepConfigure(unsigned long ulBase, unsigned long ulSequenceNum, unsigned long ulStep, unsigned long ulConfig)
long ADCSequenceDataGet(unsigned long ulBase, unsigned long ulSequenceNum, unsigned long *pulBuffer)
void ADCSequenceEnable(unsigned long ulBase, unsigned long ulSequenceNum)
ADCIntStatus(ADC0_BASE, 3, false);   // ADC interrupt sequence 3 bilgisi okuma (örnek)
ADC_CTL_CH0, ADC_CTL_CH1, ADC_CTL_IE, ADC_CTL_END   ADC_TRIGGER_PROCESSOR, ADC0_BASE, ADC1_BASE

void TimerConfigure(unsigned long ulBase, unsigned long ulConfig)
void TimerDisable / TimerEnable(unsigned long ulBase, unsigned long ulTimer)
void TimerIntClear / TimerIntDisable / TimerIntEnable(unsigned long ulBase, unsigned long ulIntFlags)
void TimerIntRegister(unsigned long ulBase, unsigned long ulTimer, void (*pfnHandler)(void))
unsigned long TimerIntStatus(unsigned long ulBase, tBoolean bMasked)
unsigned long TimerLoadGet(unsigned long ulBase, unsigned long ulTimer)
void TimerLoadSet(unsigned long ulBase, unsigned long ulTimer, unsigned long ulValue)
TIMER0_BASE   TIMER_CFG_32_BIT_PER   TIMER_TIMA_TIMEOUT   INT_TIMER0A
IntEnable, IntDisable, IntMasterEnable`;

const GF2018PWM = `// 3. soru için kâğıtta ayrıca:
SysCtlClockSet(SYSCTL_SYSDIV_12_5|SYSCTL_USE_PLL|SYSCTL_XTAL_16MHZ|SYSCTL_OSC_MAIN);
SysCtlPWMClockSet(SYSCTL_PWMDIV_z);   // z'yi kendin belirle
SYSCTL_PERIPH_PWM1
GPIOPinConfigure(GPIO_PF1_M1PWM5);
PWMGenConfigure(PWM1_BASE, PWM_GEN_2, PWM_GEN_MODE_DOWN | PWM_GEN_MODE_NO_SYNC);
PWMGenPeriodSet(PWM1_BASE, PWM_GEN_2, xxxxxx);
PWMPulseWidthSet(PWM1_BASE, PWM_OUT_5, xxxxxxx);   // %50
PWMGenEnable(PWM1_BASE, PWM_GEN_2);
PWMOutputState(PWM1_BASE, PWM_OUT_5_BIT, true);

` + GF2018;

const GF2024 = GF2018 + `

// 2024-25 kâğıdında ek olarak:
unsigned long TimerValueGet(unsigned long ulBase, unsigned long ulTimer)   // timer'ın o anki değeri`;

const GF2019 = `UARTCharsAvail(UART0_BASE)   UARTCharPut(UART0_BASE,data)   UARTCharGet(UART0_BASE)
void GPIOPinIntClear(unsigned long ulPort, unsigned char ucPins)
long GPIOPinIntStatus(unsigned long ulPort, tBoolean bMasked)
long GPIOPinRead(unsigned long ulPort, unsigned char ucPins)
void GPIOPinWrite(unsigned long ulPort, unsigned char ucPins, unsigned char ucVal)
GPIOIntDisable(ui32Port, ui32IntFlags);   // port ve pin
void ADCIntClear / ADCIntDisable / ADCIntEnable(unsigned long ulBase, unsigned long ulSequenceNum)
unsigned long ADCIntStatus(unsigned long ulBase, unsigned long ulSequenceNum, tBoolean bMasked)
ADCIntStatus(ADC0_BASE, 3, false);   // örnek
ADCSequenceDataGet(ADC0_BASE, 1, value);
void TimerDisable / TimerEnable(unsigned long ulBase, unsigned long ulTimer)
void TimerIntClear / TimerIntEnable(unsigned long ulBase, unsigned long ulIntFlags)
unsigned long TimerIntStatus(unsigned long ulBase, tBoolean bMasked)

// Başlangıç ayarları kâğıtta hazır (bkz. "Final 2019 · Başlangıç ayarları" sayfası):
uint32_t ADCBilgisi[1];
void PORTBKESMESi() { }   void ADCKESMESi() { }   void TiMERKESMESi() { }
SYSCTL_SYSDIV_4 (50 MHz) · Timer0 periyodik · PB1 çıkış · PB0 giriş, pull-up, düşen kenar kesmesi
ADC0 sequence 3, ADC_TRIGGER_ALWAYS, CH0 · UART0 115200 8N1`;

const GF2017 = `Pin isimlerini PF1, port isimlerini PORTF şeklinde kısaltabilirsiniz.
SysCtlClockSet(SYSCTL_SYSDIV_4|SYSCTL_USE_PLL|SYSCTL_XTAL_16MHZ|SYSCTL_OSC_MAIN);
SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOF);
GPIOPinTypeGPIOOutput(GPIO_PORTF_BASE, GPIO_PIN_1|GPIO_PIN_2|GPIO_PIN_3);
GPIOPinWrite(GPIO_PORTF_BASE, GPIO_PIN_1|GPIO_PIN_2|GPIO_PIN_3, 255);

ADCSequenceConfigure(ADC0_BASE, 1, ADC_TRIGGER_PROCESSOR, 0);
ADCSequenceStepConfigure(ADC0_BASE, 1, 0, ADC_CTL_TS);
ADCSequenceStepConfigure(ADC0_BASE, 1, 1, ADC_CTL_TS);
ADCSequenceStepConfigure(ADC0_BASE, 1, 2, ADC_CTL_TS);
ADCSequenceStepConfigure(ADC0_BASE,1,3,ADC_CTL_TS|ADC_CTL_IE|ADC_CTL_END);
ADCSequenceEnable(ADC0_BASE, 1);
ADCIntClear(ADC0_BASE, 1);
ADCProcessorTrigger(ADC0_BASE, 1);
ADCIntStatus(ADC0_BASE, 1, false)
ADCSequenceDataGet(ADC0_BASE, 1, değişken);

SysCtlPeripheralEnable(SYSCTL_PERIPH_UART0);
SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOA);
GPIOPinConfigure(GPIO_PA0_U0RX);
GPIOPinConfigure(GPIO_PA1_U0TX);
GPIOPinTypeUART(GPIO_PORTA_BASE, GPIO_PIN_0 | GPIO_PIN_1);
UARTConfigSetExpClk(UART0_BASE, SysCtlClockGet(), 115200,
    (UART_CONFIG_WLEN_8 | UART_CONFIG_STOP_ONE | UART_CONFIG_PAR_NONE));
UARTCharPut(UART0_BASE, 'E');
UARTCharsAvail(UART0_BASE);
UARTCharGet(UART0_BASE);`;

const GF2017LCD = `LCD kontrol uçları
  RS   veri yazılacaksa 1, komut gönderilecekse 0
  E    LCD ile pinler arasındaki veri alışverişini sağlar; 0-1-0 darbesi üretilir
  DB0–DB7   veri hattı; veri 4 ya da 8 bitlik yolla gönderilebilir

Komut                RS R/W  DB7 DB6 DB5 DB4 DB3 DB2 DB1 DB0
Ekranı sil            0   0    0   0   0   0   0   0   0   1
Kursör başa dön       0   0    0   0   0   0   0   0   1   *
Giriş kipini seç      0   0    0   0   0   0   0   1  I/D  S
Ekran aç/kapa         0   0    0   0   0   0   1   D   C   B
Kursör kaydır         0   0    0   0   0   1  S/C R/L  *   *
Fonksiyon seç         0   0    0   0   1  DL   N   F   *   *
Veri yaz              1   0    VERİ
Veri oku              1   1    VERİ

I/D 0 azalt, 1 arttır (her yazmadan sonra kursör)    S   0 kaydırma kapalı, 1 açık
D   0 ekran kapalı, 1 açık    C 0 kursör kapalı, 1 açık    B 0 blink kapalı, 1 açık
S/C 0 kursör taşınır, 1 kaydır    R/L 0 sola, 1 sağa
DL  0 veri hattı 4 bit, 1 8 bit    N 0 1 satır, 1 2 satır    F 0 5x7, 1 5x10 piksel

LCD ekranın adreslenmesi (2x16)
  1. satır: 80 81 82 … 8E 8F
  2. satır: C0 C1 C2 … CE CF

` + GF2017;

const SVG_DEF = `<defs><marker id="ok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="var(--muted)"/></marker></defs>`;
const LED = (x, y) => `<path d="M${x - 8} ${y} L${x + 8} ${y} L${x} ${y + 12} Z" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/><path d="M${x - 8} ${y + 12} H${x + 8} M${x} ${y + 12} V${y + 26} M${x - 8} ${y + 26} H${x + 8} M${x - 5} ${y + 30} H${x + 5}" stroke="var(--muted)" stroke-width="1.5" fill="none"/>`;

// 2024-25 Final S1: sınav kâğıdındaki şemadan (etiketler ve bağlantılar aynı)
const SVGF24A = `<svg viewBox="0 0 560 330" role="img" aria-label="A ve B mesafe sensörleri NAND kapısına, NAND çıkışı PA.1'e; tartı altındaki basınç sensörü adc1'e; M1 motoru PA.2'ye, ayırıcı M2 motoru PA.3'e; LED PA.4'e; Vcc'ye bağlı ref potansiyometresi adc0'a bağlı" font-family="IBM Plex Mono, monospace" font-size="12.5">${SVG_DEF}
  <g stroke="var(--muted)" stroke-width="1.5" fill="none">
    <path d="M40 130 H350"/><circle cx="50" cy="142" r="12"/><circle cx="340" cy="142" r="12"/><circle cx="372" cy="142" r="12"/>
    <path d="M384 136 L520 70"/><path d="M384 148 L520 205"/>
    <rect x="80" y="104" width="34" height="26"/><rect x="190" y="98" width="52" height="32" stroke="var(--ink)"/>
    <path d="M196 60 V96 M236 60 V96"/>
    <path d="M200 40 H232 V22 A16 16 0 0 0 200 22 Z" fill="var(--surface)"/><circle cx="216" cy="44" r="3"/>
    <path d="M196 60 H206 V40 M236 60 H226 V40"/>
    <path d="M216 6 V0 H60 V222" marker-end="url(#ok)"/>
    <rect x="210" y="134" width="12" height="22"/><path d="M216 156 V222" marker-end="url(#ok)"/>
    <rect x="327" y="170" width="26" height="22"/><rect x="359" y="170" width="26" height="22"/>
    <path d="M340 154 V170 M372 154 V170"/>
    <path d="M340 224 V192" marker-end="url(#ok)"/><path d="M372 224 V192" marker-end="url(#ok)"/>
    <path d="M440 284 V292"/>
    <path d="M2 238 H10 M6 238 V256"/><rect x="1" y="256" width="10" height="26"/><path d="M6 282 V300"/><path d="M11 269 H40" marker-end="url(#ok)"/>
  </g>
  ${LED(440, 292)}
  <rect x="40" y="224" width="460" height="60" rx="8" fill="var(--surface)" stroke="var(--muted)"/>
  <text x="270" y="270" text-anchor="middle" fill="var(--ink)" font-weight="600">Tiva ARM</text>
  <g fill="var(--ink)"><text x="48" y="273">adc0</text><text x="14" y="244" text-anchor="middle" font-size="11">Vcc</text><text x="20" y="314" fill="var(--muted)" font-size="11">ref</text>
    <text x="48" y="244">PA.1</text><text x="202" y="244">adc1</text><text x="326" y="244">PA.2</text><text x="362" y="244">PA.3</text><text x="426" y="244">PA.4</text></g>
  <g fill="var(--accent)" font-weight="600"><text x="188" y="80">A</text><text x="242" y="80">B</text><text x="331" y="185" font-size="11">M1</text><text x="363" y="185" font-size="11">M2</text></g>
  <g fill="var(--muted)" font-size="11"><text x="230" y="150">basınç</text><text x="250" y="20">NAND</text><text x="250" y="36">A=B=1 → 0 · A=0 veya B=0 → 1</text><text x="420" y="60">üst bant</text><text x="430" y="200">alt bant</text></g>
</svg>`;

// 2024-25 Final S2: sınav kâğıdındaki şemadan
const SVGF24B = `<svg viewBox="0 0 560 250" role="img" aria-label="Sensör A bandın üstünde, çıkışı PB.1'e; M1 motoru PB.3'e; LED PA.4'e; tx, rx, gnd bilgisayara bağlı" font-family="IBM Plex Mono, monospace" font-size="12.5">${SVG_DEF}
  <g stroke="var(--muted)" stroke-width="1.5" fill="none">
    <path d="M60 110 H300"/><circle cx="70" cy="122" r="12"/><circle cx="290" cy="122" r="12"/>
    <rect x="92" y="80" width="18" height="30"/><rect x="132" y="80" width="70" height="30" stroke="var(--ink)"/>
    <path d="M140 96 H176" marker-end="url(#ok)"/>
    <rect x="216" y="30" width="7" height="18" fill="var(--muted)"/><path d="M219 52 V76" stroke-dasharray="2 4"/>
    <path d="M219 30 V14 H30 V180" marker-end="url(#ok)"/>
    <path d="M290 134 V150"/><rect x="277" y="150" width="26" height="22"/><path d="M290 194 V172" marker-end="url(#ok)"/>
    <path d="M400 180 V158"/>
    <path d="M450 200 H520 M450 214 H520 M450 228 H520"/>
  </g>
  <path d="M392 146 L408 146 L400 134 Z" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/><path d="M392 134 H408 M400 134 V124 M394 122 L400 118" stroke="var(--muted)" stroke-width="1.5" fill="none"/><path d="M400 146 V158" stroke="var(--muted)" stroke-width="1.5"/>
  <rect x="10" y="180" width="440" height="60" rx="8" fill="var(--surface)" stroke="var(--muted)"/>
  <text x="200" y="226" text-anchor="middle" fill="var(--ink)" font-weight="600">Tiva ARM</text>
  <g fill="var(--ink)"><text x="20" y="200">PB.1</text><text x="272" y="200">PB.3</text><text x="384" y="200">PA.4</text><text x="424" y="204" font-size="11">tx</text><text x="424" y="218" font-size="11">rx</text><text x="416" y="232" font-size="11">gnd</text></g>
  <g fill="var(--accent)" font-weight="600"><text x="232" y="44">Sensör A</text><text x="281" y="165" font-size="11">M1</text></g>
  <g fill="var(--muted)" font-size="11"><text x="232" y="62">kutu önündeyken 0</text><text x="526" y="218">PC</text></g>
</svg>`;

// 2019 Final: kâğıttaki şemada potansiyometre AIN0'a, takometre PB0'a, yükseltme sürücüsü PB1'e bağlı
const SVGF19 = `<svg viewBox="0 0 560 200" role="img" aria-label="Yükseklik potansiyometresi (0–3.3 V) AIN0'a, takometre PB0'a, yükseltme sürücüsü PB1'e bağlı; UART0 bilgisayara" font-family="IBM Plex Mono, monospace" font-size="12.5">${SVG_DEF}
  <rect x="190" y="40" width="180" height="120" rx="8" fill="var(--surface)" stroke="var(--muted)"/>
  <text x="280" y="106" text-anchor="middle" fill="var(--ink)" font-weight="600">Tiva ARM</text>
  <g stroke="var(--muted)" stroke-width="1.5" fill="none">
    <path d="M110 60 V120"/><path d="M110 90 H190" marker-end="url(#ok)"/>
    <path d="M370 70 H520" marker-start="url(#ok)"/><path d="M370 130 H520" marker-end="url(#ok)"/>
    <path d="M280 160 V190" marker-start="url(#ok)" marker-end="url(#ok)"/>
    <path d="M420 58 H440 V48 H450 V58 H470" stroke="var(--accent)"/><path d="M420 118 H440 V108 H450 V118 H470" stroke="var(--accent)"/>
  </g>
  <g fill="var(--ink)"><text x="196" y="94">AIN0</text><text x="336" y="74">PB0</text><text x="336" y="134">PB1</text><text x="262" y="156">UART0</text></g>
  <g fill="var(--muted)" font-size="11"><text x="70" y="56">3.3 V = 1000 cm</text><text x="70" y="134">0 V = 0 cm</text><text x="10" y="82">potansiyometre</text>
    <text x="380" y="92">takometre: 1 tur → darbe</text><text x="380" y="152">sürücü: 1-0-1 → ≈1 cm</text><text x="300" y="186">bilgisayar</text></g>
</svg>`;

// 2017 Final S2: kâğıttaki şemadan (cihazın Tx'i ARM'ın Rx'ine, Rx'i Tx'ine; LED PF1'de)
const SVGF17 = `<svg viewBox="0 0 520 170" role="img" aria-label="Sıcaklık ölçüm cihazının Tx ucu ARM M4'ün Rx ucuna, Rx ucu Tx ucuna bağlı; LED PF1'e bağlı" font-family="IBM Plex Mono, monospace" font-size="12.5">${SVG_DEF}
  <rect x="10" y="20" width="150" height="110" rx="8" fill="var(--surface)" stroke="var(--muted)"/>
  <rect x="300" y="20" width="130" height="110" rx="8" fill="var(--surface)" stroke="var(--muted)"/>
  <g stroke="var(--muted)" stroke-width="1.5" fill="none"><path d="M160 60 L300 100" marker-end="url(#ok)"/><path d="M300 60 L160 100" marker-end="url(#ok)"/><path d="M430 60 H470 V70"/></g>
  ${LED(470, 70)}
  <g fill="var(--ink)" font-weight="600"><text x="85" y="44" text-anchor="middle">Sıcaklık</text><text x="85" y="60" text-anchor="middle" font-weight="400" font-size="11">ölçüm cihazı</text><text x="365" y="44" text-anchor="middle">ARM M4</text></g>
  <g fill="var(--ink)"><text x="122" y="64">Tx</text><text x="122" y="104">Rx</text><text x="306" y="64">PF1</text><text x="306" y="104">Rx</text><text x="306" y="84">Tx</text></g>
  <g fill="var(--muted)" font-size="11"><text x="10" y="152">'#' gelince 5 karakter gönderir: &amp;0000 … &amp;4095</text></g>
</svg>`;

const FTASKS = [
{id:"f24s1", page:"final-2024-s1.html", group:"Final 2024-25 Güz", tags:["ADC","Kesme","GPIO"], title:"Final 2024-25 S1 · Koliyi ağırlığa göre ayırma", src:"2024-25 Final S1",
 text:`<blockquote>Verilen otomasyon sisteminde koliler ağırlıklarına bağlı olarak istiflenmektedirler. (ADC'ler için sequence 3 kullan ve step sayısı 1) ANA program, yoklama yöntemi (kesmesiz) ile referans ADC0 değeri okunacak (Vref). Ana program PA.1 üzerinden A ve B mesafe sensörlerine ait NAND çıkışının yoklama yöntemi ile lojik '0' olmasını bekleyecek. NAND çıkışı lojik '0' olması durumunda ana program M1 motor sürücüsüne dur işareti (lojik '0') verecek. Motor duruyor ise, ADC1 ölçümü başlayacak ve ADC1 kesme alt programı, adc1 den gelen veri ile ref değeri karşılaştıracak. Vref&gt;=ADC_Değeri PA.3'e lojik '1' yapılacak ve PA.4 ledi yakılacak; tersi durumunda ise PA.3'e lojik '0' verilecek. ADC1 kesme alt programından çıkmadan önce M1 motora hareket kazandırılacak (PA.2=1). ANA program M1 hareketini algılayınca adım 0'a dönecek.</blockquote><p>Kâğıt 10.01.2025. Kanallar: ref potansiyometresi AIN0 (PE3), basınç sensörü AIN1 (PE2). ADC0 modülü ref'i yoklamayla, ADC1 modülü basıncı kesmeyle okuyor; kâğıtta hem <code>ADC0_BASE, ADC1_BASE</code> hem <code>ADC_CTL_CH0, ADC_CTL_CH1</code> verilmiş.</p>`,
 circuit:SVGF24A, given:GF2024,
 vars:{ ref:"ADC0'dan okunan referans (Vref). ADCSequenceDataGet dizi ister: tek elemanlı dizi.", basinc:"ADC1'den okunan basınç (ağırlık) değeri.", ADC1Kesmesi:"ADC1 sequence 3 dönüşümü bitince çağrılan kesme fonksiyonu." },
 L:[
  ["uint32_t ref[1], basinc[1];", "Sequence 3'te tek adım var: tek elemanlı dizi yeter. ref hem main'de hem kesmede kullanılıyor; bu yüzden global.", ["uint32_tref[1];uint32_tbasinc[1];", "volatileuint32_tref[1],basinc[1];"]],
  [""],
  ["void ADC1Kesmesi(void)", "Kesme fonksiyonu parametre almaz, değer döndürmez. Adı serbest."],
  ["{"],
  ["    ADCIntClear(ADC1_BASE, 3);", "Bayrak ilk iş temizlenir; temizlenmezse rutin bitince yeniden çağrılır."],
  ["    ADCSequenceDataGet(ADC1_BASE, 3, basinc);", "Dizinin adı zaten adres: <code>&amp;</code> gerekmez."],
  ["    if (ref[0] >= basinc[0])                                       // Vref >= ADC_Değeri", "Sorudaki karşılaştırma aynen: Vref ≥ ADC değeri."],
  ["        GPIOPinWrite(GPIO_PORTA_BASE, GPIO_PIN_3|GPIO_PIN_4, GPIO_PIN_3|GPIO_PIN_4);   // PA.3=1, PA.4 ledi yan", "PA3 ve PA4 aynı anda 1: 0001 1000 = 0x18.", ["GPIOPinWrite(GPIO_PORTA_BASE,0x18,0x18);"]],
  ["    else"],
  ["        GPIOPinWrite(GPIO_PORTA_BASE, GPIO_PIN_3, 0);                   // PA.3=0", "Soruda bu durumda yalnızca PA.3 isteniyor; LED'e dokunulmuyor."],
  ["    GPIOPinWrite(GPIO_PORTA_BASE, GPIO_PIN_2, GPIO_PIN_2);              // M1 hareket (PA.2=1)", "'Kesme alt programından çıkmadan önce M1 motora hareket kazandırılacak.' if/else'in dışında: iki durumda da çalışır.", ["GPIOPinWrite(GPIO_PORTA_BASE,GPIO_PIN_2,0x04);"]],
  ["}"],
  [""],
  ["int main(void)"],
  ["{"],
  ["    SysCtlClockSet(SYSCTL_SYSDIV_5|SYSCTL_USE_PLL|SYSCTL_XTAL_16MHZ|SYSCTL_OSC_MAIN);"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOA);", "NAND girişi, motorlar ve LED A portunda."],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOE);", "AIN0 = PE3, AIN1 = PE2: analog pinler E portunda."],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_ADC0);"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_ADC1);", "İkinci ADC modülünün saati ayrıca açılır."],
  [""],
  ["    GPIOPinTypeGPIOInput(GPIO_PORTA_BASE, GPIO_PIN_1);                         // NAND çıkışı", "NAND bir lojik çıkış sürüyor: pull-up gerekmez."],
  ["    GPIOPinTypeGPIOOutput(GPIO_PORTA_BASE, GPIO_PIN_2|GPIO_PIN_3|GPIO_PIN_4);  // M1, M2, led", "0001 1100 = 0x1C.", ["GPIOPinTypeGPIOOutput(GPIO_PORTA_BASE,0x1C);"]],
  ["    GPIOPinTypeADC(GPIO_PORTE_BASE, GPIO_PIN_2|GPIO_PIN_3);                   // AIN1, AIN0", "Pinleri analog giriş yapar. Kartta AIN0 = PE3, AIN1 = PE2.", ["GPIOPinTypeADC(GPIO_PORTE_BASE,GPIO_PIN_3|GPIO_PIN_2);", "GPIOPinTypeADC(GPIO_PORTE_BASE,0x0C);"]],
  [""],
  ["    ADCSequenceConfigure(ADC0_BASE, 3, ADC_TRIGGER_PROCESSOR, 0);", "Sequence 3 tek adımlı. Tetik yazılımdan: <code>ADCProcessorTrigger</code> çağrılınca ölçer."],
  ["    ADCSequenceStepConfigure(ADC0_BASE, 3, 0, ADC_CTL_CH0|ADC_CTL_IE|ADC_CTL_END);", "Adım 0: kanal 0 (ref). IE: bitince bayrak kalksın (yoklamada da bu bayrağa bakılıyor). END: son adım bu."],
  ["    ADCSequenceEnable(ADC0_BASE, 3);"],
  [""],
  ["    ADCSequenceConfigure(ADC1_BASE, 3, ADC_TRIGGER_PROCESSOR, 0);"],
  ["    ADCSequenceStepConfigure(ADC1_BASE, 3, 0, ADC_CTL_CH1|ADC_CTL_IE|ADC_CTL_END);", "ADC1 modülü kanal 1'i (basınç) ölçer."],
  ["    ADCSequenceEnable(ADC1_BASE, 3);"],
  ["    ADCIntRegister(ADC1_BASE, 3, ADC1Kesmesi);", "Fonksiyon adı parantezsiz: adresi verilir."],
  ["    ADCIntEnable(ADC1_BASE, 3);", "ADC1 sequence 3 kesme üretsin. ADC0'da bu satır yok: o yoklamayla okunuyor."],
  ["    IntEnable(INT_ADC1SS3);", "NVIC'te ADC1 sequence 3 kesmesinin izni. (ADCIntRegister da açar; yazmak zarar vermez.)"],
  ["    IntMasterEnable();"],
  [""],
  ["    GPIOPinWrite(GPIO_PORTA_BASE, GPIO_PIN_2, GPIO_PIN_2);              // başta M1 dönüyor", "Soru ilk durumu söylemiyor; bant çalışırken koli gelmesi bekleniyor."],
  ["    while(1)"],
  ["    {"],
  ["        ADCIntClear(ADC0_BASE, 3);                              // adım 0: Vref oku", "Önceki ölçümden kalan bayrak silinir, yoksa yoklama hemen geçer."],
  ["        ADCProcessorTrigger(ADC0_BASE, 3);"],
  ["        while (!ADCIntStatus(ADC0_BASE, 3, false));", "Yoklama: dönüşüm bitip bayrak kalkana kadar bekle. <code>false</code>: maskesiz (ham) durum; kesme açık olmasa da bayrak görünür.", ["while(ADCIntStatus(ADC0_BASE,3,false)==0);"]],
  ["        ADCSequenceDataGet(ADC0_BASE, 3, ref);"],
  [""],
  ["        while (GPIOPinRead(GPIO_PORTA_BASE, GPIO_PIN_1) != 0);  // NAND = 0 bekle", "A ve B ikisi de 1 (koli tam tartının üstünde) olunca NAND 0 olur. O ana kadar burada beklenir.", ["while(GPIOPinRead(GPIO_PORTA_BASE,GPIO_PIN_1));", "while(GPIOPinRead(GPIO_PORTA_BASE,GPIO_PIN_1)==GPIO_PIN_1);"]],
  ["        GPIOPinWrite(GPIO_PORTA_BASE, GPIO_PIN_2, 0);           // M1 dur", "Dur işareti lojik 0."],
  [""],
  ["        if (GPIOPinRead(GPIO_PORTA_BASE, GPIO_PIN_2) == 0)      // motor duruyor mu?", "Çıkış pini de okunabilir: GPIOPinRead son yazılan değeri döndürür."],
  ["            ADCProcessorTrigger(ADC1_BASE, 3);                  // ADC1 ölçümü başlasın", "Bitince ADC1Kesmesi kendiliğinden çağrılır."],
  ["        while (GPIOPinRead(GPIO_PORTA_BASE, GPIO_PIN_2) == 0);  // M1 hareketini bekle", "Kesme PA.2'yi 1 yapınca döngü biter ve adım 0'a (Vref okumaya) dönülür."],
  ["    }"],
  ["}"]
 ],
 note:`<p><b>Not:</b> PA.4 ledi soruda yalnızca yakılıyor, söndürülmesi istenmiyor. Her koli için ayrı göstermek istersen else kolunda <code>GPIOPinWrite(GPIO_PORTA_BASE, GPIO_PIN_3|GPIO_PIN_4, 0)</code> yazılabilir. Gerçek bantta NAND, koli ayrılana kadar 0 kalabilir; o zaman motor yeniden durur. Bunu önlemek için motor hareket edince NAND'ın 1'e dönmesi de beklenebilir.</p>`},

{id:"f24s2", page:"final-2024-s2.html", group:"Final 2024-25 Güz", tags:["UART","Timer","GPIO"], title:"Final 2024-25 S2 · Kutu boyunu ölçüp gönderme", src:"2024-25 Final S2",
 text:`<blockquote>Yukarıda verilen otomasyon sisteminde kutuların boyu ile ilgili bilgiler bilgisayara gönderilmek istenmektedir. (timer kesmeli veya kesmesiz yapılabilir, uart kesmeli veya kesmesiz yapılabilir.)</blockquote><ol><li>Sistem ilk durumunda durmaktadır. Motor hareket etmemektedir.</li><li>Bilgisayardan ilk önce referans bir değer ("x") beklenecektir. x = "1" … "9"</li><li>Bilgisayardan 'S' karakteri gelirse motor çalıştırılacaktır.</li><li>(Motor dönüyor ise) Kutu sensörün önünden geçince A sensörü lojik 0 üretir. Kutu geçmeye başladığı anda Timer çalıştırılacak.</li><li>Kutunun geçişi bittiği anda bilgisayara "&amp;" gönderilecek, timer durdurulacak ve tekrar ilk değerini alacak. Kutu 0.x sn üzerinde ise "#02", aksi takdirde "#123" gönderilecek.</li><li>Bilgisayardan herhangi bir anda "D" gelirse motor durdurulacak, PA.4 ledi yakılacak ve tekrar adım 2 beklenecek.</li></ol><p>Burada timer ve UART kesmesiz (yoklamayla). "Herhangi bir anda D" şartı yüzünden program hiçbir yerde bloklanmıyor: bir <code>durum</code> değişkeni hangi adımda olunduğunu tutuyor.</p>`,
 circuit:SVGF24B, given:GF2024,
 vars:{ durum:"Hangi adımdayız: 0 = x bekleniyor (adım 2), 1 = 'S' bekleniyor (adım 3), 2 = motor dönüyor (adım 4–5).", kutu:"1: kutu şu an sensörün önünde (timer çalışıyor).", x:"Bilgisayardan gelen referans: 0.x saniye.", c:"Seri porttan okunan karakter.", gecen:"Kutunun geçiş süresi, saat çevrimi olarak." },
 L:[
  ["int durum = 0, kutu = 0;"],
  ["uint32_t x, gecen;"],
  ["char c;"],
  [""],
  ["int main(void)"],
  ["{"],
  ["    SysCtlClockSet(SYSCTL_SYSDIV_5|SYSCTL_USE_PLL|SYSCTL_XTAL_16MHZ|SYSCTL_OSC_MAIN);  // 40 MHz"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_UART0);"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOA);", "UART0 pinleri (PA0, PA1) ve LED (PA4)."],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOB);", "Sensör A (PB1) ve M1 (PB3)."],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_TIMER0);"],
  ["    GPIOPinConfigure(GPIO_PA0_U0RX);"],
  ["    GPIOPinConfigure(GPIO_PA1_U0TX);"],
  ["    GPIOPinTypeUART(GPIO_PORTA_BASE, GPIO_PIN_0|GPIO_PIN_1);"],
  ["    UARTConfigSetExpClk(UART0_BASE, SysCtlClockGet(), 115200,", "Kâğıttaki satırın ilk yarısı."],
  ["        (UART_CONFIG_WLEN_8|UART_CONFIG_STOP_ONE|UART_CONFIG_PAR_NONE));", "8 veri biti, 1 stop, paritesiz."],
  ["    GPIOPinTypeGPIOInput(GPIO_PORTB_BASE, GPIO_PIN_1);      // sensör A"],
  ["    GPIOPinTypeGPIOOutput(GPIO_PORTB_BASE, GPIO_PIN_3);     // M1"],
  ["    GPIOPinTypeGPIOOutput(GPIO_PORTA_BASE, GPIO_PIN_4);     // led"],
  ["    GPIOPinWrite(GPIO_PORTB_BASE, GPIO_PIN_3, 0);           // adım 1: motor duruyor"],
  ["    TimerConfigure(TIMER0_BASE, TIMER_CFG_32_BIT_PER);", "Kâğıttaki parametre. Timer burada süre ölçmek için: aşağı sayar, geçen süre = ilk değer − o anki değer."],
  ["    TimerLoadSet(TIMER0_BASE, TIMER_A, 0xFFFFFFFF);         // ilk değer", "En büyük 32 bit değer: 40 MHz'de 107 saniyede biter, hiçbir kutu bu kadar sürmez. TimerEnable henüz yok: timer kutu gelince çalışacak."],
  [""],
  ["    while(1)"],
  ["    {"],
  ["        if (UARTCharsAvail(UART0_BASE))                         // karakter geldi mi?", "UARTCharGet karakter gelene kadar bekler; önce UARTCharsAvail ile bakılırsa program bloklanmaz, sensör de izlenebilir."],
  ["        {"],
  ["            c = UARTCharGet(UART0_BASE);"],
  ["            if (c == 'D')                                       // adım 6: her an", "D, durum ne olursa olsun önce kontrol edilir."],
  ["            {"],
  ["                GPIOPinWrite(GPIO_PORTB_BASE, GPIO_PIN_3, 0);           // motor dur"],
  ["                GPIOPinWrite(GPIO_PORTA_BASE, GPIO_PIN_4, GPIO_PIN_4);  // PA.4 ledi yan"],
  ["                TimerDisable(TIMER0_BASE, TIMER_A);", "Kutu geçerken D gelirse yarım ölçüm sonraki kutuya kalmasın."],
  ["                TimerLoadSet(TIMER0_BASE, TIMER_A, 0xFFFFFFFF);"],
  ["                kutu = 0;"],
  ["                durum = 0;                                      // adım 2'ye dön"],
  ["            }"],
  ["            else if (durum == 0 && c >= '1' && c <= '9')        // adım 2: x", "Yalnızca '1'–'9' kabul edilir."],
  ["            {"],
  ["                x = c - 48;", "ASCII '1' = 49: 48 çıkarınca sayı 1 olur. <code>c - '0'</code> aynı şey.", ["x=c-'0';"]],
  ["                durum = 1;"],
  ["            }"],
  ["            else if (durum == 1 && c == 'S')                    // adım 3: başla"],
  ["            {"],
  ["                GPIOPinWrite(GPIO_PORTB_BASE, GPIO_PIN_3, GPIO_PIN_3);  // motor çalış"],
  ["                durum = 2;"],
  ["            }"],
  ["        }"],
  [""],
  ["        if (durum == 2)                                         // motor dönüyor", "Adım 4: 'motor dönüyor ise'."],
  ["        {"],
  ["            if (kutu == 0 && GPIOPinRead(GPIO_PORTB_BASE, GPIO_PIN_1) == 0)   // kutu geldi", "Sensör 0 = kutu önünde. kutu bayrağı, aynı kutu için timer'ı tekrar tekrar başlatmamak için."],
  ["            {"],
  ["                TimerEnable(TIMER0_BASE, TIMER_A);              // adım 4: timer başla"],
  ["                kutu = 1;"],
  ["            }"],
  ["            if (kutu == 1 && GPIOPinRead(GPIO_PORTB_BASE, GPIO_PIN_1) != 0)   // kutu geçti", "Sensör 1'e döndü: kutunun geçişi bitti."],
  ["            {"],
  ["                TimerDisable(TIMER0_BASE, TIMER_A);             // timer dur"],
  ["                gecen = 0xFFFFFFFF - TimerValueGet(TIMER0_BASE, TIMER_A);", "Timer aşağı sayıyor: geçen çevrim = ilk değer − şimdiki değer. TimerValueGet kâğıtta 'o andaki değeri okuyan fonksiyon' olarak verilmiş."],
  ["                TimerLoadSet(TIMER0_BASE, TIMER_A, 0xFFFFFFFF); // ilk değerine dön", "Sorudaki 'timer tekrar ilk değerini alacaktır'."],
  ["                kutu = 0;"],
  ["                UARTCharPut(UART0_BASE, '&');"],
  ["                if (gecen > x * (SysCtlClockGet() / 10))        // 0.x sn'den uzun mu?", "0.x sn = x/10 sn. 1 sn = SysCtlClockGet() çevrim (40 000 000), 0.1 sn = 4 000 000. Örn. x = 3 → 12 000 000 çevrim.", ["if(gecen>x*4000000)"]],
  ["                {"],
  ["                    UARTCharPut(UART0_BASE, '#');"],
  ["                    UARTCharPut(UART0_BASE, '0');"],
  ["                    UARTCharPut(UART0_BASE, '2');"],
  ["                }"],
  ["                else"],
  ["                {"],
  ["                    UARTCharPut(UART0_BASE, '#');"],
  ["                    UARTCharPut(UART0_BASE, '1');"],
  ["                    UARTCharPut(UART0_BASE, '2');"],
  ["                    UARTCharPut(UART0_BASE, '3');"],
  ["                }"],
  ["            }"],
  ["        }"],
  ["    }"],
  ["}"]
 ],
 note:`<p><b>Kesmeli yol:</b> sensör PB1'e düşen + yükselen kenar (<code>GPIO_BOTH_EDGES</code>) kesmesi bağlanıp kesmede pin 0 ise TimerEnable, 1 ise ölç-gönder yapılabilir. Soru ikisine de izin veriyor. LED'in ne zaman söneceği söylenmemiş; yeniden 'S' gelince söndürmek mantıklı bir ek olur.</p>`},

{id:"f19s0", page:"final-2019-baslangic.html", group:"Final 2019", tags:["Timer","Kesme","ADC","UART","GPIO"], title:"Final 2019 · Başlangıç ayarları", src:"2019 Final · kâğıtta hazır",
 text:`<p>2019 finalinde başlangıç ayarları kâğıtta hazır verilmiş; sorular bu ayarların üstüne yazılıyor. Finallerin hepsinde aynı bloklar (saat, çevre birimi, timer, GPIO kesmesi, ADC, UART) tekrar ediyor. Bunu ezbere yazabilmek sınavda zaman kazandırır. Tek boşluk <b>TimerLoadSet</b>'in değeri (3. soru).</p><p><b>Senaryo (koşu bandı):</b> kullanıcının girdiği değerler seri porttan gelir. Takometre her turda PB0'a bir darbe yollar. PB1'den çıkan 1-0-1 darbesi bandı yaklaşık 1 cm yükseltir. Yükseklik en fazla 1000 cm (3.3 V); potansiyometre bunu Analog Kanal 0'a gerilim olarak verir.</p>`,
 circuit:SVGF19, given:GF2019,
 vars:{ ADCBilgisi:"ADC'den okunan değer. ADCSequenceDataGet dizi istediği için tek elemanlı dizi.", PORTBKESMESi:"PB0 (takometre) kesmesinde çağrılan fonksiyon (5. soru).", ADCKESMESi:"ADC0 sequence 3 dönüşümü bitince çağrılan fonksiyon (4. soru).", TiMERKESMESi:"Timer0 her 0.1 sn'de bir çağırır (3. soru)." },
 L:[
  ["uint32_t ADCBilgisi[1];"],
  [""],
  ["void PORTBKESMESi() {  //doldur"],
  ["}"],
  ["void ADCKESMESi() {    //doldur"],
  ["}"],
  ["void TiMERKESMESi() {  //doldur"],
  ["}"],
  [""],
  ["int main(void)"],
  ["{"],
  ["    SysCtlClockSet(SYSCTL_SYSDIV_4|SYSCTL_USE_PLL|SYSCTL_XTAL_16MHZ|SYSCTL_OSC_MAIN);", "Dikkat: bu kâğıtta SYSDIV_4: 200 MHz / 4 = <b>50 MHz</b>. Timer hesabı buna göre."],
  ["    IntMasterEnable();", "Kâğıtta genel izin en başta. Genelde en sona yazılır; burada ayarlar bitmeden kesme gelebilir ama kâğıttaki sıra bu."],
  ["    // Çevre birimleri"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_TIMER0);"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOB);", "Takometre PB0, sürücü PB1."],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_ADC0);"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_UART0);"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOA);", "UART0 pinleri PA0, PA1."],
  ["    // Timer ayar"],
  ["    TimerConfigure(TIMER0_BASE, TIMER_CFG_PERIODIC);", "Periyodik: 0'a inince kendini yeniden yükler. TIMER_CFG_32_BIT_PER ile aynı değer."],
  ["    TimerLoadSet(TIMER0_BASE, TIMER_A, SysCtlClockGet() / 10 - 1);   // 0.1 sn için", "<b>3. sorunun cevabı.</b> 50 MHz'de 1 sn = 50 000 000 çevrim; 0.1 sn = <b>5 000 000</b>. 0 da sayıldığı için tam değer 4 999 999; 5 000 000 de kabul.", ["TimerLoadSet(TIMER0_BASE,TIMER_A,4999999);", "TimerLoadSet(TIMER0_BASE,TIMER_A,5000000);", "TimerLoadSet(TIMER0_BASE,TIMER_A,SysCtlClockGet()/10);"]],
  ["    // Timer kesmesi"],
  ["    IntEnable(INT_TIMER0A);"],
  ["    TimerIntEnable(TIMER0_BASE, TIMER_TIMA_TIMEOUT);"],
  ["    TimerIntRegister(TIMER0_BASE, TIMER_A, TiMERKESMESi);"],
  ["    TimerEnable(TIMER0_BASE, TIMER_A);"],
  ["    // Gpio ayar"],
  ["    GPIOPinTypeGPIOOutput(GPIO_PORTB_BASE, GPIO_PIN_1);  // yükselt"],
  ["    GPIOPadConfigSet(GPIO_PORTB_BASE, GPIO_PIN_0, GPIO_STRENGTH_8MA, GPIO_PIN_TYPE_STD_WPU);", "Takometre girişi pull-up'lı: darbe 1-0-1, yani normalde 1."],
  ["    GPIOPinTypeGPIOInput(GPIO_PORTB_BASE, GPIO_PIN_0);   // tur say"],
  ["    GPIOIntRegister(GPIO_PORTB_BASE, PORTBKESMESi);"],
  ["    // Gpio kesmesi"],
  ["    GPIOIntTypeSet(GPIO_PORTB_BASE, GPIO_PIN_0, GPIO_FALLING_EDGE);", "Her darbenin 1 → 0 kenarında bir kesme: bir tur, bir kesme."],
  ["    GPIOIntEnable(GPIO_PORTB_BASE, GPIO_PIN_0);"],
  ["    IntEnable(INT_GPIOB);"],
  ["    // ADC ayar"],
  ["    ADCSequenceConfigure(ADC0_BASE, 3, ADC_TRIGGER_ALWAYS, 0);", "ALWAYS: bir dönüşüm biter bitmez yenisi başlar, ADC sürekli ölçer."],
  ["    ADCSequenceStepConfigure(ADC0_BASE, 3, 0, ADC_CTL_CH0|ADC_CTL_IE|ADC_CTL_END);"],
  ["    ADCSequenceEnable(ADC0_BASE, 3);"],
  ["    ADCProcessorTrigger(ADC0_BASE, 3);"],
  ["    // ADC kesmesi"],
  ["    ADCIntRegister(ADC0_BASE, 3, ADCKESMESi);"],
  ["    ADCIntEnable(ADC0_BASE, 3);"],
  ["    IntEnable(INT_ADC0SS3);"],
  ["    // Seriport ayar"],
  ["    GPIOPinConfigure(GPIO_PA0_U0RX);"],
  ["    GPIOPinConfigure(GPIO_PA1_U0TX);"],
  ["    GPIOPinTypeUART(GPIO_PORTA_BASE, GPIO_PIN_0|GPIO_PIN_1);"],
  ["    UARTConfigSetExpClk(UART0_BASE, SysCtlClockGet(), 115200,"],
  ["        (UART_CONFIG_WLEN_8|UART_CONFIG_STOP_ONE|UART_CONFIG_PAR_NONE));"],
  [""],
  ["    while(1)"],
  ["    {"],
  ["    }"],
  ["}"]
 ],
 note:`<p><b>Kartta çalıştırmak istersen:</b> AIN0 = PE3. Kâğıttaki ayarlarda E portu açılmamış; gerçek kartta <code>SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOE)</code> ve <code>GPIOPinTypeADC(GPIO_PORTE_BASE, GPIO_PIN_3)</code> de gerekir.</p>`},

{id:"f19s1", page:"final-2019-s1.html", group:"Final 2019", tags:["UART"], title:"Final 2019 S1 · Seriporttan değer alma", src:"2019 Final S1",
 text:`<blockquote>1. Seriporttan iletilen bilgileri aşağıda verilen değişkenlere atayan programı yazınız. (ana while(1) döngüsünde yazınız)<br>Dönme sayısı bilgisayardan #xyz gibi 4 karakterli gelmektedir. Örneğin #123 — <code>int donmesayisi;</code><br>Yükseklik bilgisi bilgisayardan *xyzt gibi 5 karakterli gelmektedir. Örneğin *0500 (koşu bandının 500 cm çıkarılması) — <code>double yukseklikbilgisi;</code></blockquote><p>Her karakterden 48 ('0') çıkarılınca rakam elde edilir; sayı soldan sağa <code>sayi = sayi * 10 + rakam</code> ile kurulur: '1','2','3' → 1 → 12 → 123.</p>`,
 circuit:SVGF19, given:GF2019,
 vars:{ donmesayisi:"Bilgisayarın istediği tur sayısı (#xyz). Kesmede de kullanılacağı için volatile.", yukseklikbilgisi:"Hedef yükseklik, cm (*xyzt).", c:"Okunan ilk karakter: hangi bilginin geldiğini söyler.", i:"Döngü sayacı." },
 L:[
  ["volatile int donmesayisi = 0;", "Kâğıtta <code>int donmesayisi;</code>. Kesmede (5. soru) okunduğu için volatile daha doğru.", ["intdonmesayisi;", "intdonmesayisi=0;"]],
  ["volatile double yukseklikbilgisi = 0;", "", ["doubleyukseklikbilgisi;", "doubleyukseklikbilgisi=0;"]],
  ["char c;"],
  ["int i;"],
  [""],
  ["    while(1)"],
  ["    {"],
  ["        if (UARTCharsAvail(UART0_BASE))                 // karakter geldi mi?", "Kesmeler de çalıştığı için ana döngü bloklanmasın: önce karakter var mı diye bakılır."],
  ["        {"],
  ["            c = UARTCharGet(UART0_BASE);                // ilk karakter: # ya da *"],
  ["            if (c == '#')                               // #xyz → dönme sayısı"],
  ["            {"],
  ["                donmesayisi = 0;", "Her yeni değerde sıfırdan kurulur."],
  ["                for (i = 0; i < 3; i++)                 // x, y, z", "# sonrası 3 rakam."],
  ["                    donmesayisi = donmesayisi * 10 + (UARTCharGet(UART0_BASE) - 48);", "Her turda bir rakam: önceki değer 10 ile çarpılıp yeni rakam eklenir. #123 → 1 → 12 → 123.", ["donmesayisi=donmesayisi*10+UARTCharGet(UART0_BASE)-48;", "donmesayisi=donmesayisi*10+(UARTCharGet(UART0_BASE)-'0');"]],
  ["            }"],
  ["            else if (c == '*')                          // *xyzt → yükseklik"],
  ["            {"],
  ["                yukseklikbilgisi = 0;"],
  ["                for (i = 0; i < 4; i++)                 // x, y, z, t", "* sonrası 4 rakam: *0500 → 0 → 0 → 5 → 50 → 500."],
  ["                    yukseklikbilgisi = yukseklikbilgisi * 10 + (UARTCharGet(UART0_BASE) - 48);", "", ["yukseklikbilgisi=yukseklikbilgisi*10+UARTCharGet(UART0_BASE)-48;", "yukseklikbilgisi=yukseklikbilgisi*10+(UARTCharGet(UART0_BASE)-'0');"]],
  ["            }"],
  ["        }"],
  ["    }"]
 ],
 note:`<p><b>Döngüsüz yazım:</b> <code>x = UARTCharGet(UART0_BASE) - 48;</code> gibi her rakamı ayrı okuyup <code>donmesayisi = x*100 + y*10 + z;</code> ve <code>yukseklikbilgisi = x*1000 + y*100 + z*10 + t;</code> yazmak da aynı sonucu verir.</p>`},

{id:"f19s2", page:"final-2019-s2.html", group:"Final 2019", tags:["GPIO"], title:"Final 2019 S2 · Bandı hedef yüksekliğe getirme", src:"2019 Final S2",
 text:`<blockquote>2. Koşu bandını, yükseklikbilgisi değişkeni değeri seviyesine getirecek kodu yazınız. (ana while(1) döngüsünde yazınız)</blockquote><p>PB1'den çıkan her 1-0-1 darbesi bandı ≈1 cm yükseltiyor. Bandın şu anki yüksekliği bir sayaçta (<code>mevcut</code>) tutuluyor; hedefe gelene kadar darbe gönderilip sayaç artırılıyor. Sürücü yalnızca yükseltiyor, alçaltma yok.</p>`,
 circuit:SVGF19, given:GF2019,
 vars:{ mevcut:"Bandın şu anki yüksekliği (cm): gönderilen darbe sayısı. Timer kesmesinde de (3. soru) değişeceği için volatile.", yukseklikbilgisi:"1. soruda seri porttan alınan hedef yükseklik (cm)." },
 L:[
  ["volatile int mevcut = 0;                       // şu anki yükseklik, cm", "Başlangıçta bant en aşağıda kabul ediliyor."],
  [""],
  ["    while(1)"],
  ["    {"],
  ["        while (mevcut < yukseklikbilgisi)          // hedefe gelene kadar", "Her turda 1 cm: hedefe ulaşınca döngü biter."],
  ["        {"],
  ["            GPIOPinWrite(GPIO_PORTB_BASE, GPIO_PIN_1, GPIO_PIN_1);  // 1", "Darbenin ilk 1'i. Çıkış pini açılışta 0'dır; önce 1'e çekilir."],
  ["            SysCtlDelay(1000);", "Sürücünün kenarı görebilmesi için kısa bekleme. Süre soruda verilmemiş; birkaç bin tur yeterli."],
  ["            GPIOPinWrite(GPIO_PORTB_BASE, GPIO_PIN_1, 0);           // 0"],
  ["            SysCtlDelay(1000);"],
  ["            GPIOPinWrite(GPIO_PORTB_BASE, GPIO_PIN_1, GPIO_PIN_1);  // 1", "1-0-1 tamam: bant ≈1 cm yükseldi."],
  ["            mevcut++;", "", ["mevcut=mevcut+1;", "mevcut+=1;"]],
  ["        }"],
  ["    }"]
 ]},

{id:"f19s3", page:"final-2019-s3.html", group:"Final 2019", tags:["Timer","Kesme","GPIO"], title:"Final 2019 S3 · Timer ile 0.1 sn'de 1 cm", src:"2019 Final S3",
 text:`<blockquote>3. Koşu bandını 0.1 saniyede bir 1 cm arttırarak, yükseklikbilgisi değişkeni değeri seviyesine getirecek kodu yazınız. Seviyeye ulaşıldığında timer'i durdurunuz. (void TiMERKESMESi()) ve TimerLoadSet(TIMER0_BASE, TIMER_A, ***Buradaki değeri belirleyiniz***); // 0.1sn için</blockquote><p>Saat SYSDIV_4: <b>50 MHz</b>. 2. sorudaki döngü yerine her 0.1 sn'de timer kesmesi bir darbe gönderiyor.</p>`,
 circuit:SVGF19, given:GF2019,
 vars:{ mevcut:"Bandın şu anki yüksekliği (cm).", yukseklikbilgisi:"Hedef yükseklik (cm)." },
 L:[
  ["    TimerLoadSet(TIMER0_BASE, TIMER_A, SysCtlClockGet() / 10 - 1);   // 0.1 sn için", "50 MHz × 0.1 sn = <b>5 000 000</b> çevrim. 0 da sayıldığı için 4 999 999 tam değer.", ["TimerLoadSet(TIMER0_BASE,TIMER_A,4999999);", "TimerLoadSet(TIMER0_BASE,TIMER_A,5000000);", "TimerLoadSet(TIMER0_BASE,TIMER_A,SysCtlClockGet()/10);"]],
  [""],
  ["volatile int mevcut = 0;"],
  [""],
  ["void TiMERKESMESi()"],
  ["{"],
  ["    TimerIntClear(TIMER0_BASE, TIMER_TIMA_TIMEOUT);", "Rutinin ilk işi."],
  ["    if (mevcut < yukseklikbilgisi)                // daha gelinmedi: 1 cm artır"],
  ["    {"],
  ["        GPIOPinWrite(GPIO_PORTB_BASE, GPIO_PIN_1, GPIO_PIN_1);  // 1"],
  ["        GPIOPinWrite(GPIO_PORTB_BASE, GPIO_PIN_1, 0);           // 0", "Kesmede uzun bekleme yapılmaz; ardışık iki yazma arası birkaç çevrim. Sürücü daha uzun darbe isterse araya kısa bir SysCtlDelay konur."],
  ["        GPIOPinWrite(GPIO_PORTB_BASE, GPIO_PIN_1, GPIO_PIN_1);  // 1"],
  ["        mevcut++;"],
  ["    }"],
  ["    else"],
  ["        TimerDisable(TIMER0_BASE, TIMER_A);       // seviyeye ulaşıldı: timer dur", "Sorudaki 'seviyeye ulaşıldığında timer'ı durdurunuz'. Yeni bir hedef gelince TimerEnable ile yeniden başlatılır."],
  ["}"]
 ]},

{id:"f19s4", page:"final-2019-s4.html", group:"Final 2019", tags:["ADC","Kesme","UART"], title:"Final 2019 S4 · ADC'den yüksekliği okuma", src:"2019 Final S4",
 text:`<blockquote>4. Analog kanal 0'dan okunan gerilim değerini, metrik bilgiye (cm) dönüştüren kodu yazınız ve yukseklikbilgisi değişkeni ile karşılaştırınız. Eşitlik olması durumunda seriporttan bilgisayara 'a' karakterini gönderiniz. (void ADCKESMESi())</blockquote><p>12 bit ADC: 0–4095 ↔ 0–3.3 V. Soruda 3.3 V = 1000 cm, 0 V = 0 cm.</p>`,
 circuit:SVGF19, given:GF2019,
 vars:{ gerilim:"Okunan değerin volt karşılığı.", cm:"Gerilimin santimetre karşılığı.", ADCBilgisi:"Kâğıtta tanımlı tek elemanlı dizi." },
 L:[
  ["void ADCKESMESi()"],
  ["{"],
  ["    ADCIntClear(ADC0_BASE, 3);"],
  ["    ADCSequenceDataGet(ADC0_BASE, 3, ADCBilgisi);", "Kâğıttaki örnekte sequence 1 yazılı ama ayarlar sequence 3 için yapılmış: 3."],
  ["    double gerilim = ADCBilgisi[0] * 3.3 / 4095;      // 0–4095 → 0–3.3 V", "Örn. 2048 → 1.65 V. 3.3 ondalıklı olduğu için işlem double yapılır.", ["doublegerilim=ADCBilgisi[0]*3.3/4096;"]],
  ["    double cm = gerilim * 1000 / 3.3;                 // 3.3 V = 1000 cm", "1.65 V → 500 cm. İki satır tek satırda da yazılabilir: <code>ADCBilgisi[0] * 1000.0 / 4095</code>.", ["doublecm=gerilim*1000/3.3;", "doublecm=ADCBilgisi[0]*1000.0/4095;"]],
  ["    if ((int)cm == (int)yukseklikbilgisi)             // eşitlik", "Ondalıklı sayılar neredeyse hiç birebir eşit çıkmaz; tam sayı kısımları karşılaştırılır. 1 cm ≈ 4 ADC basamağı.", ["if((int)cm==yukseklikbilgisi)"]],
  ["        UARTCharPut(UART0_BASE, 'a');"],
  ["}"]
 ],
 note:`<p>ADC <code>ADC_TRIGGER_ALWAYS</code> ile sürekli ölçtüğü için bant hedefteyken 'a' arka arkaya defalarca gönderilir. Bir kez göndermek istersen bir bayrak değişkeni tutulur.</p>`},

{id:"f19s5", page:"final-2019-s5.html", group:"Final 2019", tags:["Kesme","GPIO","UART"], title:"Final 2019 S5 · Takometre ile tur sayma", src:"2019 Final S5",
 text:`<blockquote>5. Takometreden okunan dönme sayısını PORTB.0 kesmesi kullanarak tespit ediniz. Bilgisayardan gönderilen donmesayisi bilgisi ile takometreden gelen dönme sayısı birbirine eşit olduğu anda seriporttan 'bitti' mesajını gönderiniz. (void PORTBKESMESi())</blockquote><p>PB0 düşen kenar kesmesi başlangıç ayarlarında açık: her tur bir kesme.</p>`,
 circuit:SVGF19, given:GF2019,
 vars:{ tur:"Takometreden sayılan tur. Kesmede değiştiği için volatile.", donmesayisi:"1. soruda bilgisayardan gelen hedef tur sayısı." },
 L:[
  ["volatile int tur = 0;"],
  [""],
  ["void PORTBKESMESi()"],
  ["{"],
  ["    GPIOIntClear(GPIO_PORTB_BASE, GPIO_PIN_0);", "Kâğıttaki eski adıyla <code>GPIOPinIntClear</code>; ikisi de kabul.", ["GPIOPinIntClear(GPIO_PORTB_BASE,GPIO_PIN_0);"]],
  ["    tur++;                                      // bir tur daha", "", ["tur=tur+1;", "tur+=1;"]],
  ["    if (tur == donmesayisi)", "'Eşit olduğu anda': her kesmede karşılaştırılır."],
  ["    {"],
  ["        UARTCharPut(UART0_BASE, 'b');", "UARTCharPut tek karakter gönderir; 'bitti' harf harf."],
  ["        UARTCharPut(UART0_BASE, 'i');"],
  ["        UARTCharPut(UART0_BASE, 't');"],
  ["        UARTCharPut(UART0_BASE, 't');"],
  ["        UARTCharPut(UART0_BASE, 'i');"],
  ["        GPIOIntDisable(GPIO_PORTB_BASE, GPIO_PIN_0);   // sayma bitti", "Kâğıtta 'port ve pin' diye verilmiş: sayma bittikten sonra kesme kapatılır. Şart değil ama verilmesi bunun için."],
  ["    }"],
  ["}"]
 ]},

{id:"f18s1", page:"final-2018-s1.html", group:"Final 2018", tags:["UART","GPIO"], title:"Final 2018 S1 · #xy / &xy ile LED yakma", src:"2018 Final S1 (35p)",
 text:`<blockquote>Soru 1: Tiva kitinde PORTF'nin 1. pinine bağlı kırmızı led bulunmaktadır. Bir bilgisayardan Tiva kitinin seriportuna #xy ve &amp;xy gibi 3 karakterden oluşan değerler gelmektedir. # karakteri yak anlamında, &amp; karakteri çarp ve yak anlamındadır. Seriporttan gelecek 3 karaktere göre kırmızı leddeki işlemleri gerçekleştiren kodu yazınız. (Gelen ascii karakterinden sayı elde edebilmek için 48 çıkartmanız gerekmektedir: x = gelenkarakter − 48)</blockquote><p>Örnekler: <code>#37</code> → 37 kez yak-söndür · <code>&amp;54</code> → 5·4 = 20 kez · <code>#91</code> → 91 kez · <code>&amp;10</code> → 0 kez.</p><p>Dosya adı 2018; kâğıdın üstündeki tarih 26.05.2016 (Mikroişlemci 2 son sınav).</p>`,
 given:GF2018,
 vars:{ c:"Gelen ilk karakter: # ya da &.", x:"İkinci karakterin sayı değeri.", y:"Üçüncü karakterin sayı değeri.", n:"Kaç kez yakıp söndürüleceği.", i:"Döngü sayacı." },
 L:[
  ["int main(void)"],
  ["{"],
  ["    SysCtlClockSet(SYSCTL_SYSDIV_5|SYSCTL_USE_PLL|SYSCTL_XTAL_16MHZ|SYSCTL_OSC_MAIN);  // 40 MHz"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_UART0);"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOA);"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOF);", "Kırmızı LED PF1."],
  ["    GPIOPinConfigure(GPIO_PA0_U0RX);"],
  ["    GPIOPinConfigure(GPIO_PA1_U0TX);"],
  ["    GPIOPinTypeUART(GPIO_PORTA_BASE, GPIO_PIN_0|GPIO_PIN_1);"],
  ["    UARTConfigSetExpClk(UART0_BASE, SysCtlClockGet(), 115200,"],
  ["        (UART_CONFIG_WLEN_8|UART_CONFIG_STOP_ONE|UART_CONFIG_PAR_NONE));"],
  ["    GPIOPinTypeGPIOOutput(GPIO_PORTF_BASE, GPIO_PIN_1);"],
  [""],
  ["    char c;"],
  ["    int x, y, n, i;"],
  ["    while(1)"],
  ["    {"],
  ["        c = UARTCharGet(UART0_BASE);              // 1. karakter: # ya da &", "UARTCharGet karakter gelene kadar bekler; başka iş olmadığı için burada beklemek sorun değil."],
  ["        if (c != '#' && c != '&') continue;       // başka karakterse atla", "Araya yanlış karakter girerse sıradaki # ya da &'yi bekler. <code>continue</code> döngünün başına döner."],
  ["        x = UARTCharGet(UART0_BASE) - 48;         // 2. karakter", "'3' = 51 → 51 − 48 = 3.", ["x=UARTCharGet(UART0_BASE)-'0';"]],
  ["        y = UARTCharGet(UART0_BASE) - 48;         // 3. karakter", "", ["y=UARTCharGet(UART0_BASE)-'0';"]],
  ["        if (c == '#')"],
  ["            n = x * 10 + y;                       // yan yana: 3,7 → 37", "# : iki rakam yan yana okunur, onlar basamağı x.", ["n=10*x+y;"]],
  ["        else"],
  ["            n = x * y;                            // çarp: 5,4 → 20", "&amp; : iki rakam çarpılır."],
  ["        for (i = 0; i < n; i++)                   // n kez yak-söndür", "n = 0 ise döngü hiç çalışmaz: &amp;10 örneği."],
  ["        {"],
  ["            GPIOPinWrite(GPIO_PORTF_BASE, GPIO_PIN_1, GPIO_PIN_1);   // yak", "Değer bit konumunda: PF1 için 2 (GPIO_PIN_1).", ["GPIOPinWrite(GPIO_PORTF_BASE,GPIO_PIN_1,2);", "GPIOPinWrite(GPIO_PORTF_BASE,0x02,0x02);"]],
  ["            SysCtlDelay(SysCtlClockGet() / 6);                       // 0.5 sn", "Süre soruda yok; yanıp sönme gözle görülsün yeter. /6 → 0.5 sn, /3 → 1 sn.", ["SysCtlDelay(SysCtlClockGet()/3);", "SysCtlDelay(6666666);"]],
  ["            GPIOPinWrite(GPIO_PORTF_BASE, GPIO_PIN_1, 0);            // söndür", "", ["GPIOPinWrite(GPIO_PORTF_BASE,0x02,0);"]],
  ["            SysCtlDelay(SysCtlClockGet() / 6);", "", ["SysCtlDelay(SysCtlClockGet()/3);", "SysCtlDelay(6666666);"]],
  ["        }"],
  ["    }"],
  ["}"]
 ]},

{id:"f18s2", page:"final-2018-s2.html", group:"Final 2018", tags:["ADC","GPIO"], title:"Final 2018 S2 · Sıcaklık arttı mı azaldı mı", src:"2018 Final S2 (40p)",
 text:`<blockquote>Soru 2: Analog kanal 0'a bağlı bir sıcaklık sensörü ve portf'nin 1. ve 2. pinlerine bağlı kırmızı ve yeşil led bulunmaktadır. Sensörü 1 saniyede bir okuyunuz. Gelen analog değer, bir önce gelen analog değerden yüksek ise kırmızı, düşük ise yeşil ledi yakınız. (İlk analog değerini saklayacağınız değişkeni 0 olarak ayarlayınız.)</blockquote><p>Soru kırmızı = PF1, yeşil = PF2 diyor (kartta PF2 mavi; sınavda soruya göre yazılır). Analog kanal 0 = AIN0 = PE3. Burada yoklama ve SysCtlDelay kullanıldı; timer kesmesiyle de yapılabilir.</p>`,
 given:GF2018,
 vars:{ deger:"ADC'den okunan değer (tek elemanlı dizi).", onceki:"Bir önceki ölçüm. Soruda başlangıç değeri 0 isteniyor." },
 L:[
  ["uint32_t deger[1];"],
  ["uint32_t onceki = 0;                    // ilk değer 0", "Sorunun parantez içindeki şartı."],
  [""],
  ["int main(void)"],
  ["{"],
  ["    SysCtlClockSet(SYSCTL_SYSDIV_5|SYSCTL_USE_PLL|SYSCTL_XTAL_16MHZ|SYSCTL_OSC_MAIN);"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_ADC0);"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOE);", "AIN0 pini PE3."],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOF);"],
  ["    GPIOPinTypeADC(GPIO_PORTE_BASE, GPIO_PIN_3);                     // AIN0 = PE3"],
  ["    GPIOPinTypeGPIOOutput(GPIO_PORTF_BASE, GPIO_PIN_1|GPIO_PIN_2);   // kırmızı, yeşil", "0000 0110 = 0x06.", ["GPIOPinTypeGPIOOutput(GPIO_PORTF_BASE,0x06);"]],
  [""],
  ["    ADCSequenceConfigure(ADC0_BASE, 3, ADC_TRIGGER_PROCESSOR, 0);", "Sequence 3: tek adım, tek ölçüm. Tetik yazılımdan."],
  ["    ADCSequenceStepConfigure(ADC0_BASE, 3, 0, ADC_CTL_CH0|ADC_CTL_IE|ADC_CTL_END);"],
  ["    ADCSequenceEnable(ADC0_BASE, 3);"],
  ["    ADCIntClear(ADC0_BASE, 3);"],
  [""],
  ["    while(1)"],
  ["    {"],
  ["        ADCProcessorTrigger(ADC0_BASE, 3);                // ölçümü başlat"],
  ["        while (!ADCIntStatus(ADC0_BASE, 3, false));       // bitmesini bekle", "Kâğıtta örnek olarak verilen <code>ADCIntStatus(ADC0_BASE, 3, false)</code> tam bu iş için.", ["while(ADCIntStatus(ADC0_BASE,3,false)==0);"]],
  ["        ADCIntClear(ADC0_BASE, 3);"],
  ["        ADCSequenceDataGet(ADC0_BASE, 3, deger);"],
  ["        if (deger[0] > onceki)                            // arttı: kırmızı"],
  ["            GPIOPinWrite(GPIO_PORTF_BASE, GPIO_PIN_1|GPIO_PIN_2, GPIO_PIN_1);", "Maske iki LED'i kapsıyor: kırmızı yanarken yeşil söner.", ["GPIOPinWrite(GPIO_PORTF_BASE,0x06,0x02);"]],
  ["        else if (deger[0] < onceki)                       // azaldı: yeşil", "Eşitse ikisine de dokunulmuyor; soru o durumu söylemiyor."],
  ["            GPIOPinWrite(GPIO_PORTF_BASE, GPIO_PIN_1|GPIO_PIN_2, GPIO_PIN_2);", "", ["GPIOPinWrite(GPIO_PORTF_BASE,0x06,0x04);"]],
  ["        onceki = deger[0];                                // bir sonraki tur için sakla", "Karşılaştırmadan <b>sonra</b> güncellenir; önce yapılırsa hep eşit çıkar."],
  ["        SysCtlDelay(SysCtlClockGet() / 3);                // 1 sn", "40 MHz'de 1 sn: 40 000 000 / 3 tur.", ["SysCtlDelay(13333333);"]],
  ["    }"],
  ["}"]
 ]},

{id:"f18s3", page:"final-2018-s3.html", group:"Final 2018", tags:["PWM"], title:"Final 2018 S3 · PF1'den 1 kHz %50 PWM", src:"2018 Final S3 (25p)",
 text:`<blockquote>Soru 3: PF1'den 1khz frekansında %50 doluluk oranında pwm oluşturunuz. PWM saat ayarı: z'yi kendi isteğine göre belirleyiniz. <code>SysCtlClockSet(SYSCTL_SYSDIV_12_5|…)</code> <code>SysCtlPWMClockSet(SYSCTL_PWMDIV_z);</code></blockquote><p>Hesap: SYSDIV_12_5 → 200 MHz / 12.5 = <b>16 MHz</b>. PWMDIV_64 seçilirse PWM saati 16 MHz / 64 = 250 kHz. 1 kHz için periyot 250 000 / 1000 = <b>250</b>, %50 için darbe genişliği <b>125</b>.</p><table class="tb"><tr><th>z</th><th>PWM saati</th><th>periyot</th><th>%50</th></tr><tr><td>1</td><td>16 MHz</td><td>16000</td><td>8000</td></tr><tr><td>8</td><td>2 MHz</td><td>2000</td><td>1000</td></tr><tr><td>64</td><td>250 kHz</td><td>250</td><td>125</td></tr></table><p>Sayaç 16 bit: periyot 65535'i geçmemeli. Hangi z'yi seçersen 3 satırı ona göre yaz.</p>`,
 given:GF2018PWM,
 L:[
  ["int main(void)"],
  ["{"],
  ["    SysCtlClockSet(SYSCTL_SYSDIV_12_5|SYSCTL_USE_PLL|SYSCTL_XTAL_16MHZ|SYSCTL_OSC_MAIN);  // 16 MHz", "Kâğıtta verilen satır."],
  ["    SysCtlPWMClockSet(SYSCTL_PWMDIV_64);             // 16 MHz / 64 = 250 kHz", "z serbest. Seçtiğin z periyot ve genişlik satırlarını belirler.", ["SysCtlPWMClockSet(SYSCTL_PWMDIV_1);", "SysCtlPWMClockSet(SYSCTL_PWMDIV_2);", "SysCtlPWMClockSet(SYSCTL_PWMDIV_4);", "SysCtlPWMClockSet(SYSCTL_PWMDIV_8);", "SysCtlPWMClockSet(SYSCTL_PWMDIV_16);", "SysCtlPWMClockSet(SYSCTL_PWMDIV_32);"]],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_PWM1);", "PF1 = M1PWM5: PWM <b>1</b> modülü."],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOF);"],
  ["    GPIOPinTypePWM(GPIO_PORTF_BASE, GPIO_PIN_1);", "Pini PWM'e devreder (alternatif fonksiyon). Kâğıtta yok ama gerekli; GPIOPinTypeUART'ın PWM karşılığı."],
  ["    GPIOPinConfigure(GPIO_PF1_M1PWM5);", "Kâğıtta verilmiş: PF1'in işlevi Modül 1 PWM çıkışı 5."],
  ["    PWMGenConfigure(PWM1_BASE, PWM_GEN_2, PWM_GEN_MODE_DOWN|PWM_GEN_MODE_NO_SYNC);", "Çıkış 5, jeneratör 2'ye ait (her jeneratör 2 çıkış: 4 ve 5 → GEN_2). Aşağı sayan mod."],
  ["    PWMGenPeriodSet(PWM1_BASE, PWM_GEN_2, 250);      // 250 kHz / 1 kHz", "Periyot PWM saati cinsinden: 250 000 / 1 000 = 250.", ["PWMGenPeriodSet(PWM1_BASE,PWM_GEN_2,16000);", "PWMGenPeriodSet(PWM1_BASE,PWM_GEN_2,8000);", "PWMGenPeriodSet(PWM1_BASE,PWM_GEN_2,4000);", "PWMGenPeriodSet(PWM1_BASE,PWM_GEN_2,2000);", "PWMGenPeriodSet(PWM1_BASE,PWM_GEN_2,1000);", "PWMGenPeriodSet(PWM1_BASE,PWM_GEN_2,500);"]],
  ["    PWMPulseWidthSet(PWM1_BASE, PWM_OUT_5, 125);     // %50", "Periyodun yarısı.", ["PWMPulseWidthSet(PWM1_BASE,PWM_OUT_5,8000);", "PWMPulseWidthSet(PWM1_BASE,PWM_OUT_5,4000);", "PWMPulseWidthSet(PWM1_BASE,PWM_OUT_5,2000);", "PWMPulseWidthSet(PWM1_BASE,PWM_OUT_5,1000);", "PWMPulseWidthSet(PWM1_BASE,PWM_OUT_5,500);", "PWMPulseWidthSet(PWM1_BASE,PWM_OUT_5,250);"]],
  ["    PWMGenEnable(PWM1_BASE, PWM_GEN_2);", "Jeneratör saymaya başlar."],
  ["    PWMOutputState(PWM1_BASE, PWM_OUT_5_BIT, true);", "Çıkış 5 pine verilir. Burada <code>_BIT</code>'li sabit kullanılır."],
  ["    while(1)", "PWM donanımda üretilir; döngü boş kalır."],
  ["    {"],
  ["    }"],
  ["}"]
 ]},

{id:"f17s1", page:"final-2017-s1.html", group:"Final 2017", tags:["LCD","GPIO"], title:"Final 2017 S1 · LCD'ye 'A' yazdırma", src:"2017 Final S1",
 text:`<blockquote>SORU 1: Verilen LCD Komut Tablosu ile ekranın ilk satırı 2. sütuna 'A' karakteri yazdırınız. Aşağıdaki boşlukları kullanınız. Lcd başlangıcında 3 kez 30h göndermenize gerek yoktur.</blockquote><p>LCD 4 bit modda: RS = PB0, E = PB1, D4–D7 = PB4–PB7. Her 8 bitlik değer önce üst, sonra alt 4 bit olarak gönderilir; her yarımdan sonra E'ye 0-1-0 darbesi. Kâğıtta hazır verilen #define satırları burada da hazır gösteriliyor. Komut tablosu ve adres haritası "Sınav kâğıdında verilen" kısmında.</p>`,
 given:GF2017LCD,
 vars:{ LCDPORT:"LCD'nin bağlı olduğu port: GPIO_PORTB_BASE.", RS:"PB0: 0 = komut, 1 = veri.", E:"PB1: 0-1-0 darbesiyle LCD veriyi alır.", D4:"PB4: veri hattı.", D5:"PB5", D6:"PB6", D7:"PB7", c:"Gönderilecek komut baytı.", d:"Yazılacak karakter (ASCII).", x:"Satır: 1 ya da 2.", y:"Sütun: 1–16.", Lcd_Komut:"RS = 0 ile bir komut baytını 4+4 bit gönderir.", Lcd_Putch:"RS = 1 ile bir karakter yazar.", Lcd_Goto:"Kursörü x. satır y. sütuna taşır.", Lcd_Temizle:"Ekranı siler.", Lcd_Init:"LCD'yi 4 bit, 2 satır, 5x7 moduna ayarlar." },
 L:[
  ["#define LCDPORT GPIO_PORTB_BASE", null, null, "fix"],
  ["#define RS GPIO_PIN_0     // portb.0", null, null, "fix"],
  ["#define E  GPIO_PIN_1     // portb.1", null, null, "fix"],
  ["#define D4 GPIO_PIN_4     // portb.4", null, null, "fix"],
  ["#define D5 GPIO_PIN_5     // portb.5", null, null, "fix"],
  ["#define D6 GPIO_PIN_6     // portb.6", null, null, "fix"],
  ["#define D7 GPIO_PIN_7     // portb.7", null, null, "fix"],
  [""],
  ["void Lcd_Komut(unsigned char c)"],
  ["{"],
  ["    GPIOPinWrite(LCDPORT, RS, 0);                          // RS = 0: komut", "Tablo 4: komutlarda RS = 0."],
  ["    GPIOPinWrite(LCDPORT, D4|D5|D6|D7, c & 0xF0);          // üst 4 bit", "Bayt 8 bit, hat 4 bit: önce üst yarı. Üst yarı zaten PB4–PB7 konumunda: kaydırmaya gerek yok. Örn. 0x28 &amp; 0xF0 = 0x20.", ["GPIOPinWrite(LCDPORT,0xF0,c&0xF0);", "GPIOPinWrite(LCDPORT,D4|D5|D6|D7,(c&0xF0));"]],
  ["    GPIOPinWrite(LCDPORT, E, E);                           // E: 0 → 1", "LCD veriyi E'nin 1 → 0 inişinde alır: 0-1-0 darbesi."],
  ["    SysCtlDelay(1000);"],
  ["    GPIOPinWrite(LCDPORT, E, 0);                           // E: 1 → 0"],
  ["    GPIOPinWrite(LCDPORT, D4|D5|D6|D7, (c & 0x0F) << 4);   // alt 4 bit", "Alt yarı bit 0–3'te: PB4–PB7'ye gelmesi için 4 sola kaydırılır. 0x28 → 0x08 → 0x80.", ["GPIOPinWrite(LCDPORT,0xF0,(c&0x0F)<<4);", "GPIOPinWrite(LCDPORT,D4|D5|D6|D7,c<<4);"]],
  ["    GPIOPinWrite(LCDPORT, E, E);"],
  ["    SysCtlDelay(1000);"],
  ["    GPIOPinWrite(LCDPORT, E, 0);"],
  ["    SysCtlDelay(50000);                                    // LCD komutu işlesin", "LCD her komuttan sonra bir süre meşgul; Ekranı sil en uzun süren komut (≈1.6 ms). 50 MHz'de 50000 tur ≈ 3 ms."],
  ["}"],
  [""],
  ["void Lcd_Putch(unsigned char d)"],
  ["{"],
  ["    GPIOPinWrite(LCDPORT, RS, RS);                         // RS = 1: veri", "Tek fark burada: veri yazarken RS = 1. Gerisi Lcd_Komut ile aynı.", ["GPIOPinWrite(LCDPORT,RS,1);"]],
  ["    GPIOPinWrite(LCDPORT, D4|D5|D6|D7, d & 0xF0);", "'A' = 0x41: önce 0x40, sonra 0x10.", ["GPIOPinWrite(LCDPORT,0xF0,d&0xF0);", "GPIOPinWrite(LCDPORT,D4|D5|D6|D7,(d&0xF0));"]],
  ["    GPIOPinWrite(LCDPORT, E, E);"],
  ["    SysCtlDelay(1000);"],
  ["    GPIOPinWrite(LCDPORT, E, 0);"],
  ["    GPIOPinWrite(LCDPORT, D4|D5|D6|D7, (d & 0x0F) << 4);", "", ["GPIOPinWrite(LCDPORT,0xF0,(d&0x0F)<<4);", "GPIOPinWrite(LCDPORT,D4|D5|D6|D7,d<<4);"]],
  ["    GPIOPinWrite(LCDPORT, E, E);"],
  ["    SysCtlDelay(1000);"],
  ["    GPIOPinWrite(LCDPORT, E, 0);"],
  ["    SysCtlDelay(50000);"],
  ["}"],
  [""],
  ["void Lcd_Goto(char x, char y)"],
  ["{"],
  ["    if (x == 1)"],
  ["        Lcd_Komut(0x80 + (y - 1));                         // 1. satır: 80h–8Fh", "Adres tablosu: 1. satır 1. sütun 0x80. 2. sütun 0x81.", ["Lcd_Komut(0x80+y-1);", "Lcd_Komut(0x80+((y-1)%16));"]],
  ["    else"],
  ["        Lcd_Komut(0xC0 + (y - 1));                         // 2. satır: C0h–CFh", "", ["Lcd_Komut(0xC0+y-1);", "Lcd_Komut(0xC0+((y-1)%16));"]],
  ["}"],
  [""],
  ["void Lcd_Temizle(void)"],
  ["{"],
  ["    Lcd_Komut(0x01);                                       // ekranı sil", "Tablo 4: Ekranı Sil = 0000 0001."],
  ["}"],
  [""],
  ["void Lcd_Init(void)"],
  ["{"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOB);"],
  ["    GPIOPinTypeGPIOOutput(LCDPORT, RS|E|D4|D5|D6|D7);", "PB0, PB1, PB4–PB7: 1111 0011 = 0xF3.", ["GPIOPinTypeGPIOOutput(LCDPORT,0xF3);", "GPIOPinTypeGPIOOutput(GPIO_PORTB_BASE,0xF3);"]],
  ["    Lcd_Komut(0x28);                                       // fonksiyon seç", "0 0 1 DL N F * * → DL = 0 (4 bit), N = 1 (2 satır), F = 0 (5x7): 0010 1000 = <b>0x28</b>."],
  ["    Lcd_Komut(0x0C);                                       // ekran aç", "0 0 0 0 1 D C B → D = 1, kursör ve blink kapalı: 0000 1100 = <b>0x0C</b>. Kursör açık istenirse 0x0E, blink de 0x0F.", ["Lcd_Komut(0x0E);", "Lcd_Komut(0x0F);"]],
  ["    Lcd_Temizle();                                         // ekran sil", "", ["Lcd_Komut(0x01);"]],
  ["    Lcd_Komut(0x06);                                       // giriş kipi", "0 0 0 0 0 1 I/D S → I/D = 1 (kursör ilerlesin), S = 0 (kaydırma yok): 0000 0110 = <b>0x06</b>."],
  ["}"],
  [""],
  ["void main(void)"],
  ["{"],
  ["    SysCtlClockSet(SYSCTL_SYSDIV_4|SYSCTL_USE_PLL|SYSCTL_XTAL_16MHZ|SYSCTL_OSC_MAIN);", "Kâğıttaki satır: 50 MHz."],
  ["    Lcd_Init();"],
  ["    Lcd_Goto(1, 2);                                        // 1. satır, 2. sütun", "Adres 0x81."],
  ["    Lcd_Putch('A');", "", ["Lcd_Putch(0x41);", "Lcd_Putch(65);"]],
  ["    while(1);"],
  ["}"]
 ],
 note:`<p><b>Not:</b> Şablonda prototip <code>Lcd_init</code>, fonksiyon <code>Lcd_Init</code> yazılmış; C büyük/küçük harfe duyarlı olduğu için ikisi aynı olmalı. Gerçek LCD 8 bit modda açılır; 4 bite geçmek için önce tek bir 0x2 yarım baytı gönderilir. Soru bunu (3 kez 30h ile birlikte) istemiyor.</p>`},

{id:"f17s2", page:"final-2017-s2.html", group:"Final 2017", tags:["UART","ADC","GPIO"], title:"Final 2017 S2 · Sıcaklık cihazıyla seriport", src:"2017 Final S2",
 text:`<blockquote>Soru 2: Sıcaklık ölçüm cihazı ile ARM M4 işlemcisinin seriport ile haberleşeceği bir program yazacağız. Sıcaklık ölçüm cihazına seriporttan '#' karakteri gelince, 12 bitlik bir sıcaklık verisini 5 karakter olacak şekilde seri porttan göndermek üzere ayarlanmıştır (0 için &amp;0000, 4095 için &amp;4095). ARM M4 içinde bulunan sıcaklık sensörü okunacak ve bir değişkende referans verisi olarak kaydedilecektir. Ardından seriport ile Sıcaklık Ölçüm Cihazından veriler istenecektir. Gelecek olan 5 karakterden, ilk karakter haricindekiler ile bir tamsayı verisi elde edilecektir. Referans veri &gt; Karşılaştırılacak değer ise led yanacak aksi halde söndürülecektir.</blockquote><p>İç sıcaklık sensörü kâğıttaki gibi sequence 1'in 4 adımında <code>ADC_CTL_TS</code> ile okunuyor; 4 örneğin ortalaması referans. LED PF1.</p>`,
 circuit:SVGF17, given:GF2017,
 vars:{ adc:"Sequence 1'in 4 adımının sonuçları: 4 elemanlı dizi.", referans:"İç sensörden okunan referans (4 örneğin ortalaması).", deger:"Cihazdan gelen 4 rakamdan kurulan sayı (0–4095).", i:"Döngü sayacı." },
 L:[
  ["uint32_t adc[4];", "Sequence 1 dört adım ölçüyor; ADCSequenceDataGet dört değeri birden yazar."],
  ["uint32_t referans, deger;"],
  ["int i;"],
  [""],
  ["int main(void)"],
  ["{"],
  ["    SysCtlClockSet(SYSCTL_SYSDIV_4|SYSCTL_USE_PLL|SYSCTL_XTAL_16MHZ|SYSCTL_OSC_MAIN);"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_ADC0);"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOF);"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_UART0);"],
  ["    SysCtlPeripheralEnable(SYSCTL_PERIPH_GPIOA);"],
  ["    GPIOPinTypeGPIOOutput(GPIO_PORTF_BASE, GPIO_PIN_1);      // led", "İç sıcaklık sensörü bir pine bağlı değil: GPIOPinTypeADC gerekmez."],
  ["    GPIOPinConfigure(GPIO_PA0_U0RX);"],
  ["    GPIOPinConfigure(GPIO_PA1_U0TX);"],
  ["    GPIOPinTypeUART(GPIO_PORTA_BASE, GPIO_PIN_0|GPIO_PIN_1);"],
  ["    UARTConfigSetExpClk(UART0_BASE, SysCtlClockGet(), 115200,"],
  ["        (UART_CONFIG_WLEN_8|UART_CONFIG_STOP_ONE|UART_CONFIG_PAR_NONE));"],
  [""],
  ["    ADCSequenceConfigure(ADC0_BASE, 1, ADC_TRIGGER_PROCESSOR, 0);", "Sequence 1: 4 adıma kadar."],
  ["    ADCSequenceStepConfigure(ADC0_BASE, 1, 0, ADC_CTL_TS);", "TS: kanal yerine iç sıcaklık sensörü."],
  ["    ADCSequenceStepConfigure(ADC0_BASE, 1, 1, ADC_CTL_TS);"],
  ["    ADCSequenceStepConfigure(ADC0_BASE, 1, 2, ADC_CTL_TS);"],
  ["    ADCSequenceStepConfigure(ADC0_BASE, 1, 3, ADC_CTL_TS|ADC_CTL_IE|ADC_CTL_END);", "Son adım: bitince bayrak kalksın (IE), dizi burada bitsin (END)."],
  ["    ADCSequenceEnable(ADC0_BASE, 1);"],
  [""],
  ["    ADCIntClear(ADC0_BASE, 1);                               // referansı oku", "Kâğıttaki sıra: temizle, tetikle, bekle, al."],
  ["    ADCProcessorTrigger(ADC0_BASE, 1);"],
  ["    while (!ADCIntStatus(ADC0_BASE, 1, false));", "", ["while(ADCIntStatus(ADC0_BASE,1,false)==0);"]],
  ["    ADCSequenceDataGet(ADC0_BASE, 1, adc);"],
  ["    referans = (adc[0] + adc[1] + adc[2] + adc[3]) / 4;     // 4 örneğin ortalaması", "Tek değer de alınabilir (<code>referans = adc[0];</code>); ortalama gürültüyü azaltır.", ["referans=(adc[0]+adc[1]+adc[2]+adc[3]+2)/4;", "referans=adc[0];"]],
  [""],
  ["    while(1)"],
  ["    {"],
  ["        UARTCharPut(UART0_BASE, '#');                        // cihazdan veri iste"],
  ["        while (UARTCharGet(UART0_BASE) != '&');              // ilk karakter: &", "İlk karakter sayıya katılmıyor; & gelene kadar okunup atılır.", ["UARTCharGet(UART0_BASE);"]],
  ["        deger = 0;"],
  ["        for (i = 0; i < 4; i++)                              // 4 rakam", "&amp;4095 → 4 → 40 → 409 → 4095."],
  ["            deger = deger * 10 + (UARTCharGet(UART0_BASE) - 48);", "", ["deger=deger*10+UARTCharGet(UART0_BASE)-48;", "deger=deger*10+(UARTCharGet(UART0_BASE)-'0');"]],
  ["        if (referans > deger)                                // referans büyükse yak"],
  ["            GPIOPinWrite(GPIO_PORTF_BASE, GPIO_PIN_1, GPIO_PIN_1);"],
  ["        else"],
  ["            GPIOPinWrite(GPIO_PORTF_BASE, GPIO_PIN_1, 0);"],
  ["    }"],
  ["}"]
 ]}
];

// Finallerde geçen ADC, PWM, UART ve diğer adlar için sözlük eki
Object.assign(GL, {
  SYSCTL_SYSDIV_4: "Saat bölücü: 200 MHz / 4 = <b>50 MHz</b>. 2017 ve 2019 finallerinde bu kullanılmış.",
  SYSCTL_SYSDIV_12_5: "Saat bölücü: 200 MHz / 12.5 = <b>16 MHz</b>.",
  SysCtlPWMClockSet: "PWM modülünün saatini sistem saatinden böler: PWM saati = sistem saati / PWMDIV.",
  SYSCTL_PWMDIV_1: "PWM saati = sistem saati / 1.", SYSCTL_PWMDIV_2: "PWM saati = sistem saati / 2.", SYSCTL_PWMDIV_4: "PWM saati = sistem saati / 4.",
  SYSCTL_PWMDIV_8: "PWM saati = sistem saati / 8.", SYSCTL_PWMDIV_16: "PWM saati = sistem saati / 16.", SYSCTL_PWMDIV_32: "PWM saati = sistem saati / 32.",
  SYSCTL_PWMDIV_64: "PWM saati = sistem saati / 64. 16 MHz'de 250 kHz.",
  SYSCTL_PERIPH_PWM1: "PWM1 modülünün saati.",
  SYSCTL_PERIPH_ADC0: "ADC0 modülünün saati.", SYSCTL_PERIPH_ADC1: "ADC1 modülünün saati. Kartta iki ADC modülü var; ikisi de aynı 12 analog kanalı okuyabilir.",
  GPIOPinTypeADC: "Pinleri analog giriş yapar (dijital işlev kapanır). AIN0 = PE3, AIN1 = PE2.",
  GPIOPinTypePWM: "Pinleri PWM çıkışına devreder (alternatif fonksiyon açılır).",
  GPIO_PF1_M1PWM5: "PF1'in alternatif işlevi: PWM modül 1, çıkış 5.",
  PWMGenConfigure: "(modül, jeneratör, mod): jeneratörün sayma biçimini ayarlar.",
  PWM1_BASE: "PWM1 modülünün adresi.",
  PWM_GEN_2: "Jeneratör 2: çıkış 4 ve 5'i üretir.",
  PWM_GEN_MODE_DOWN: "Sayıcı periyottan 0'a aşağı sayar.",
  PWM_GEN_MODE_NO_SYNC: "Yeni periyot/genişlik değerleri hemen uygulanır.",
  PWMGenPeriodSet: "Periyodu PWM saati cinsinden ayarlar: PWM saati / istenen frekans. 16 bitlik sayaç: en çok 65535.",
  PWMPulseWidthSet: "Çıkışın 1 kaldığı süre, PWM saati cinsinden. Doluluk = genişlik / periyot.",
  PWM_OUT_5: "PWM çıkışı 5 (genişlik ayarında kullanılır).",
  PWM_OUT_5_BIT: "Çıkış 5'in bit maskesi (PWMOutputState'te kullanılır).",
  PWMGenEnable: "Jeneratörü çalıştırır.",
  PWMOutputState: "(modül, çıkış bitleri, true/false): çıkışı pine verir ya da keser.",
  ADC0_BASE: "ADC0 modülünün adresi.", ADC1_BASE: "ADC1 modülünün adresi.",
  ADCSequenceConfigure: "(modül, sequence, tetik, öncelik): örnekleme dizisini ayarlar. Sequence 3 tek adımlı, 1 ve 2 dört adımlı, 0 sekiz adımlı.",
  ADCSequenceStepConfigure: "(modül, sequence, adım, ayar): bir adımda hangi kanalın ölçüleceği ve son adım olup olmadığı.",
  ADCSequenceEnable: "Diziyi çalışmaya hazır hale getirir.",
  ADCProcessorTrigger: "Yazılımdan ölçümü başlatır (ADC_TRIGGER_PROCESSOR ile).",
  ADCIntStatus: "Dönüşüm bitti bayrağını döndürür. <code>false</code>: maskesiz (ham) durum, kesme açık olmasa da görünür.",
  ADCIntClear: "Dönüşüm bitti bayrağını temizler.",
  ADCSequenceDataGet: "Dizinin sonuçlarını verilen diziye yazar (adım sayısı kadar eleman). 12 bit: 0–4095.",
  ADCIntRegister: "ADC kesmesinde çağrılacak fonksiyonu kaydeder.",
  ADCIntEnable: "Seçilen dizinin kesme üretmesine izin verir.",
  ADC_TRIGGER_PROCESSOR: "Ölçüm yazılımdan, ADCProcessorTrigger ile başlar.",
  ADC_TRIGGER_ALWAYS: "Ölçüm bitince hemen yenisi başlar: sürekli örnekleme.",
  ADC_CTL_CH0: "Analog kanal 0 (AIN0 = PE3).", ADC_CTL_CH1: "Analog kanal 1 (AIN1 = PE2).",
  ADC_CTL_IE: "Bu adım bitince kesme bayrağı kalksın.",
  ADC_CTL_END: "Dizinin son adımı bu.",
  ADC_CTL_TS: "Kanal yerine işlemcinin iç sıcaklık sensörü ölçülür.",
  INT_ADC0SS3: "ADC0 sequence 3 kesmesinin numarası.", INT_ADC1SS3: "ADC1 sequence 3 kesmesinin numarası.",
  INT_GPIOB: "B portunun kesme numarası.",
  TimerDisable: "Timer'ı durdurur; sayıcı o anki değerinde kalır.",
  TimerValueGet: "Timer'ın o anki değerini okur. Aşağı sayan timer'da geçen çevrim = yüklenen değer − okunan değer.",
  TIMER_CFG_PERIODIC: "Periyodik mod: 0'a inince kendini yeniden yükler (TIMER_CFG_32_BIT_PER ile aynı).",
  GPIOIntDisable: "Seçilen pinlerin kesmesini kapatır.",
  GPIOPinIntClear: "GPIOIntClear'ın eski (StellarisWare) adı.",
  false: "bool yanlış değeri, yani 0.",
  for: "<code>for (başlangıç; koşul; artış)</code>: koşul doğru oldukça tekrar eder.",
  continue: "Döngünün kalanını atlayıp bir sonraki tura geçer.",
  char: "1 baytlık karakter tipi. 'A' gibi tek tırnaklı karakterlerin ASCII değerini tutar.",
  double: "Ondalıklı sayı tipi.",
  unsigned: "İşaretsiz: negatif değer almaz."
});
