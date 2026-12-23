
/* =========================================
   SAHM AL-MOHAND - INTERACTIONS
========================================= */

// MARKET DATA

const markets = {

    saudi: {
        symbol: "TASI · SAUDI MARKET",
        title: "السوق السعودي",
        description:
            "نقدم دراسة متخصصة للقطاعات القيادية والشركات المدرجة، مع تحديد مستويات العرض والطلب وتطبيق منهجيات مدروسة لإدارة المخاطر.",
        features: [
            "التحليل الفني والمالي للشركات",
            "متابعة السيولة والاتجاهات القطاعية",
            "تنظيم المحفظة الاستثمارية السعودية"
        ]
    },

    us: {
        symbol: "S&P 500 · NASDAQ · US MARKET",
        title: "السوق المالي الأمريكي",
        description:
            "متابعة وتحليل الأسهم الأمريكية والقطاعات الرئيسية، ورصد الفرص الاستثمارية وفق التحليل الفني والأساسي.",
        features: [
            "تحليل الأسهم الأمريكية والقطاعات",
            "متابعة المؤشرات الاقتصادية والسيولة",
            "تحديد مناطق الدخول والخروج وإدارة المخاطر"
        ]
    },

    gold: {
        symbol: "XAUUSD · GOLD MARKET",
        title: "سوق الذهب والمعادن",
        description:
            "تحليل تحركات الذهب ومتابعة العوامل المؤثرة في أسعاره، مع دراسة الاتجاهات والمناطق الفنية المهمة.",
        features: [
            "تحليل حركة الذهب ومستويات الأسعار",
            "متابعة الأخبار والبيانات الاقتصادية",
            "تحديد السيناريوهات وإدارة المخاطر"
        ]
    }

};


// SELECT MARKET ELEMENTS

const marketTabs = document.querySelectorAll(".market-tab");

const marketSymbol = document.getElementById("marketSymbol");
const marketTitle = document.getElementById("marketTitle");
const marketDescription = document.getElementById("marketDescription");
const marketFeatures = document.getElementById("marketFeatures");

const marketConsultationBtn = document.getElementById("marketConsultationBtn");
const consultationMessages = {
    saudi: "مرحباً، أرغب في حجز استشارة في السوق السعودي مع فريق سهم المهند.",
    us: "مرحباً، أرغب في حجز استشارة في السوق الأمريكي مع فريق سهم المهند.",
    gold: "مرحباً، أرغب في حجز استشارة في سوق الذهب مع فريق سهم المهند."
};
const whatsappConsultationNumber = "201146759606";



// UPDATE MARKET CONTENT

function updateMarket(marketName) {

    const market = markets[marketName];

    if (!market) return;

    // Update active tab

    marketTabs.forEach(tab => {

        tab.classList.toggle(
            "active",
            tab.dataset.market === marketName
        );

    });


    // Update content

    marketSymbol.textContent = market.symbol;
    marketTitle.textContent = market.title;
    marketDescription.textContent = market.description;

    // Match the WhatsApp consultation button and pre-filled message to the selected market.
    if (marketConsultationBtn) {
        const marketLabels = {
            saudi: "السوق السعودي",
            us: "السوق الأمريكي",
            gold: "سوق الذهب"
        };
        const message = consultationMessages[marketName] || consultationMessages.saudi;
        marketConsultationBtn.href =
            `https://wa.me/${whatsappConsultationNumber}?text=${encodeURIComponent(message)}`;
        marketConsultationBtn.innerHTML =
            `احجز استشارتك في ${marketLabels[marketName]} <span>←</span>`;
    }



    // Update features

    marketFeatures.innerHTML = "";

    market.features.forEach(feature => {

        const li = document.createElement("li");

        li.textContent = feature;

        marketFeatures.appendChild(li);

    });

}


// MARKET TAB EVENTS

marketTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        updateMarket(tab.dataset.market);

    });

});


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// CLOSE MOBILE MENU AFTER CLICKING LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// INITIALIZE DEFAULT MARKET

updateMarket("saudi");

/* =========================================
   ABOUT NAVIGATION
========================================= */

document.querySelectorAll('a[href="#about"]').forEach(link => {

    link.addEventListener('click', function (e) {

        e.preventDefault();

        const aboutSection = document.getElementById('about');

        if (aboutSection) {
            aboutSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

    });

});


/* =====================================================
   SAHM AL-MOHAND
   SAUDI MARKET - CANDLESTICK CHART
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const canvas = document.getElementById("saudiCandlestickChart");

    if (!canvas) {
        console.error("Saudi chart canvas not found!");
        return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) return;


    /* =============================================
       01. DEMO MARKET DATA
    ============================================= */

    const marketData = [
        { open: 103.2, high: 105.8, low: 101.8, close: 102.4, volume: 35 },
        { open: 102.4, high: 104.1, low: 100.2, close: 101.1, volume: 42 },
        { open: 101.1, high: 102.8, low: 98.5, close: 99.0, volume: 38 },
        { open: 99.0, high: 100.2, low: 96.8, close: 97.5, volume: 45 },
        { open: 97.5, high: 100.8, low: 96.9, close: 100.0, volume: 48 },
        { open: 100.0, high: 103.2, low: 99.1, close: 102.5, volume: 56 },
        { open: 102.5, high: 105.5, low: 101.8, close: 104.2, volume: 51 },
        { open: 104.2, high: 106.5, low: 103.1, close: 105.8, volume: 43 },
        { open: 105.8, high: 107.2, low: 104.5, close: 106.5, volume: 58 },
        { open: 106.5, high: 108.1, low: 105.4, close: 107.5, volume: 62 },
        { open: 107.5, high: 110.2, low: 106.9, close: 109.3, volume: 67 },
        { open: 109.3, high: 112.0, low: 108.5, close: 110.8, volume: 72 }
    ];


    /* =============================================
       02. INDICATOR SETTINGS
    ============================================= */

    const indicators = {
        support: true,
        movingAverage: true,
        trend: true
    };


    /* =============================================
       03. CHART COLORS
    ============================================= */

    const colors = {
        background: "#0D1015",
        grid: "rgba(255,255,255,0.055)",
        text: "#858993",
        bullish: "#35C6C1",
        bearish: "#D5B45D",
        support: "rgba(53,198,193,0.10)",
        resistance: "rgba(213,180,93,0.12)",
        movingAverage: "#35C6C1",
        trend: "rgba(210,215,225,0.55)"
    };


    /* =============================================
       04. CHART DIMENSIONS
    ============================================= */

    function resizeCanvas() {

        const rect = canvas.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        const dpr = window.devicePixelRatio || 1;

        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        drawChart();

    }


    /* =============================================
       05. CHART DRAWING
    ============================================= */

    function drawChart() {

        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        if (!width || !height) return;

        ctx.clearRect(0, 0, width, height);

        ctx.fillStyle = colors.background;
        ctx.fillRect(0, 0, width, height);

        const padding = {
            top: 25,
            right: 55,
            bottom: 48,
            left: 20
        };

        const chartWidth = width - padding.left - padding.right;
        const chartHeight = height - padding.top - padding.bottom;

        const minPrice = 94;
        const maxPrice = 116;

        const priceToY = price => {

            return padding.top +
                ((maxPrice - price) / (maxPrice - minPrice)) *
                chartHeight;

        };

        const slotWidth = chartWidth / marketData.length;

        const candleWidth = Math.min(25, slotWidth * 0.38);

        const candleX = index =>
            padding.left + slotWidth * index + slotWidth / 2;


        /* GRID LINES */

        ctx.strokeStyle = colors.grid;
        ctx.lineWidth = 1;

        for (let price = 95; price <= 115; price += 5) {

            const y = priceToY(price);

            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(width - padding.right, y);
            ctx.stroke();

            ctx.fillStyle = colors.text;
            ctx.font = "11px Arial";
            ctx.textAlign = "left";

            ctx.fillText(
                price.toFixed(1),
                width - padding.right + 8,
                y + 4
            );

        }


        /* SUPPORT & RESISTANCE */

        if (indicators.support) {

            // Resistance Zone

            const resistanceTop = priceToY(113);
            const resistanceBottom = priceToY(111);

            ctx.fillStyle = colors.resistance;

            ctx.fillRect(
                padding.left,
                resistanceTop,
                chartWidth,
                resistanceBottom - resistanceTop
            );

            ctx.strokeStyle = "rgba(213,180,93,0.35)";
            ctx.setLineDash([5, 4]);

            ctx.strokeRect(
                padding.left,
                resistanceTop,
                chartWidth,
                resistanceBottom - resistanceTop
            );

            ctx.setLineDash([]);

            ctx.fillStyle = "#D5B45D";
            ctx.font = "11px Arial";
            ctx.textAlign = "left";

            ctx.fillText(
                "Resistance Zone",
                padding.left + 10,
                resistanceTop + 15
            );


            // Support Zone

            const supportTop = priceToY(99);
            const supportBottom = priceToY(97);

            ctx.fillStyle = colors.support;

            ctx.fillRect(
                padding.left,
                supportTop,
                chartWidth,
                supportBottom - supportTop
            );

            ctx.strokeStyle = "rgba(53,198,193,0.35)";
            ctx.setLineDash([5, 4]);

            ctx.strokeRect(
                padding.left,
                supportTop,
                chartWidth,
                supportBottom - supportTop
            );

            ctx.setLineDash([]);

            ctx.fillStyle = "#35C6C1";
            ctx.textAlign = "left";

            ctx.fillText(
                "Support Zone",
                padding.left + 10,
                supportTop + 15
            );

        }


        /* MOVING AVERAGE */

        if (indicators.movingAverage) {

            ctx.beginPath();

            ctx.strokeStyle = colors.movingAverage;
            ctx.lineWidth = 2.5;

            marketData.forEach((item, index) => {

                const start = Math.max(0, index - 3);

                const values = marketData
                    .slice(start, index + 1)
                    .map(data => data.close);

                const average =
                    values.reduce((sum, value) => sum + value, 0) /
                    values.length;

                const x = candleX(index);
                const y = priceToY(average);

                if (index === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }

            });

            ctx.stroke();

        }


        /* TREND LINE */

        if (indicators.trend) {

            ctx.beginPath();

            ctx.strokeStyle = colors.trend;
            ctx.lineWidth = 1.5;
            ctx.setLineDash([6, 5]);

            ctx.moveTo(
                candleX(0),
                priceToY(102)
            );

            ctx.lineTo(
                candleX(marketData.length - 1),
                priceToY(111)
            );

            ctx.stroke();

            ctx.setLineDash([]);

        }


        /* CANDLESTICKS */

        marketData.forEach((item, index) => {

            const x = candleX(index);

            const openY = priceToY(item.open);
            const closeY = priceToY(item.close);
            const highY = priceToY(item.high);
            const lowY = priceToY(item.low);

            const isBullish = item.close >= item.open;

            const color = isBullish
                ? colors.bullish
                : colors.bearish;


            // Candle Wick

            ctx.beginPath();

            ctx.strokeStyle = color;
            ctx.lineWidth = 1.6;

            ctx.moveTo(x, highY);
            ctx.lineTo(x, lowY);

            ctx.stroke();


            // Candle Body

            ctx.fillStyle = isBullish
                ? colors.bullish
                : "rgba(213,180,93,0.08)";

            ctx.strokeStyle = color;
            ctx.lineWidth = 1.5;

            const bodyHeight = Math.max(
                Math.abs(closeY - openY),
                2
            );

            ctx.fillRect(
                x - candleWidth / 2,
                Math.min(openY, closeY),
                candleWidth,
                bodyHeight
            );

            ctx.strokeRect(
                x - candleWidth / 2,
                Math.min(openY, closeY),
                candleWidth,
                bodyHeight
            );

        });


        /* VOLUME BARS */

        const volumeBottom = height - 18;
        const maxVolume = Math.max(
            ...marketData.map(item => item.volume)
        );

        marketData.forEach((item, index) => {

            const x = candleX(index);

            const barHeight =
                (item.volume / maxVolume) * 28;

            const isBullish = item.close >= item.open;

            ctx.fillStyle = isBullish
                ? "rgba(53,198,193,0.25)"
                : "rgba(213,180,93,0.22)";

            ctx.fillRect(
                x - candleWidth / 2,
                volumeBottom - barHeight,
                candleWidth,
                barHeight
            );

        });


        /* WEEK LABELS */

        ctx.fillStyle = colors.text;
        ctx.font = "10px Arial";
        ctx.textAlign = "center";

        marketData.forEach((item, index) => {

            if (index % 2 === 0) {

                ctx.fillText(
                    `أسبوع ${index + 1}`,
                    candleX(index),
                    height - 4
                );

            }

        });

    }


    /* =============================================
       06. INDICATOR BUTTONS
    ============================================= */

    const indicatorButtons = document.querySelectorAll(
        ".saudi-indicator"
    );

    indicatorButtons.forEach(button => {

        const type = button.dataset.indicator;

        const indicatorMap = {
            support: "support",
            "moving-average": "movingAverage",
            trend: "trend"
        };

        const key = indicatorMap[type];

        if (!key) return;

        button.classList.toggle("active", indicators[key]);

        button.setAttribute(
            "aria-pressed",
            String(indicators[key])
        );

        button.addEventListener("click", () => {

            indicators[key] = !indicators[key];

            button.classList.toggle(
                "active",
                indicators[key]
            );

            button.setAttribute(
                "aria-pressed",
                String(indicators[key])
            );

            drawChart();

        });

    });


    /* =============================================
       07. RESPONSIVE CHART
    ============================================= */

    if (typeof ResizeObserver !== "undefined") {

        const observer = new ResizeObserver(() => {
            resizeCanvas();
        });

        observer.observe(canvas);

    } else {

        window.addEventListener("resize", resizeCanvas);

    }

    resizeCanvas();

});


/* =====================================================
   SAHM AL-MOHAND
   SAUDI STOCK MARKET SYSTEM
   Tabs + Candlestick Chart + Technical Indicators
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =============================================
       01. ELEMENTS
    ============================================= */

    const canvas = document.getElementById("saudiCandlestickChart");
    const tabs = document.querySelectorAll(".saudi-sector-tab");

    if (!canvas || !tabs.length) {
        console.error("Saudi Market elements not found.");
        return;
    }

    const ctx = canvas.getContext("2d");

    const elements = {
        category: document.getElementById("saudiAnalysisCategory"),
        description: document.getElementById("saudiAnalysisDescription"),
        trend: document.getElementById("saudiTrendDescription"),
        risk: document.getElementById("saudiRiskDescription"),
        points: document.getElementById("saudiAnalysisPoints"),

        symbol: document.getElementById("saudiChartSymbol"),
        title: document.getElementById("saudiChartTitle"),

        open: document.getElementById("saudiOpen"),
        high: document.getElementById("saudiHigh"),
        low: document.getElementById("saudiLow"),
        close: document.getElementById("saudiClose"),
        ma: document.getElementById("saudiMA")
    };


    /* =============================================
       02. MARKET DATA
       Illustrative educational data
    ============================================= */

    const sectors = {

        tasi: {
            category: "SAUDI MARKET STRUCTURAL MODEL",
            symbol: "TASI · SCALE 100",
            title: "المؤشر العام (نموذج هيكلي)",

            description:
                "نموذج تعليمي يوضح كيفية تحديد القمم والقيعان الصاعدة ومناطق اختيار الدعم المحوري والمتوسط المتحرك على الفاصل اليومي والأسبوعي.",

            trend:
                "مسار صاعد مرحلي مع مناطق تجميع",

            risk:
                "مراقبة الإغلاق أعلى منطقة الدعم المحوري وإدارة حجم السيولة النقدية في المحفظة.",

            points: [
                "قراءة هيكل السوق وتحديد الاتجاه الرئيسي قبل البحث عن الفرص الفردية.",
                "احترام مناطق الدعم التاريخية كمناطق اختبار للطلب وليست إشارة دخول آلية.",
                "مقارنة أحجام التداول عند الاختراقات لتمييز الزخم الحقيقي عن الاختراق الكاذب."
            ],

            stats: {
                open: "110.2",
                high: "113.9",
                low: "109.8",
                close: "112.8",
                ma: "109.1"
            },

            candles: [
                [103.2, 105.8, 101.8, 102.4, 35],
                [102.4, 104.1, 100.2, 101.1, 42],
                [101.1, 102.8, 98.5, 99.0, 38],
                [99.0, 100.2, 96.8, 97.5, 45],
                [97.5, 100.8, 96.9, 100.0, 48],
                [100.0, 103.2, 99.1, 102.5, 56],
                [102.5, 105.5, 101.8, 104.2, 51],
                [104.2, 106.5, 103.1, 105.8, 43],
                [105.8, 107.2, 104.5, 106.5, 58],
                [106.5, 108.1, 105.4, 107.5, 62],
                [107.5, 110.2, 106.9, 109.3, 67],
                [109.3, 112.0, 108.5, 110.8, 72]
            ],

            support: [97, 99],
            resistance: [111, 113]
        },


        banks: {
            category: "BANKING & FINANCIAL SERVICES",
            symbol: "BANKS · SCALE 100",
            title: "قطاع المصارف والخدمات المالية",

            description:
                "نموذج توضيحي لقراءة الأسهم القيادية ذات التوزيعات النقدية، مع الربط بين التحليل المالي وجودة الأرباح والهوامش والمستويات الفنية.",

            trend:
                "تذبذب عرضي مائل للصعود التدريجي",

            risk:
                "مراعاة حساسية القطاع لدورات أسعار الفائدة ونمو محفظة الإقراض.",

            points: [
                "متابعة نتائج الربع المالي ونمو صافي دخل العمولات الخاصة.",
                "تحديد القنوات السعرية الهادئة المناسبة للتقييم الاستثماري المتدرج.",
                "توزيع المراكز وعدم تركيز كامل السيولة عند مستوى سعري واحد."
            ],

            stats: {
                open: "108.9",
                high: "111.5",
                low: "108.2",
                close: "110.8",
                ma: "108.1"
            },

            candles: [
                [99.0, 101.2, 97.8, 100.1, 40],
                [100.1, 101.0, 98.9, 99.5, 38],
                [99.5, 102.8, 99.1, 102.0, 52],
                [102.0, 104.2, 101.3, 103.5, 58],
                [103.5, 104.1, 101.9, 102.8, 43],
                [102.8, 105.4, 102.1, 104.8, 55],
                [104.8, 106.0, 103.9, 105.5, 61],
                [105.5, 106.3, 104.6, 105.0, 45],
                [105.0, 108.0, 104.8, 107.2, 66],
                [107.2, 109.1, 106.4, 108.1, 70],
                [108.1, 109.0, 106.8, 107.7, 49],
                [107.7, 111.0, 107.5, 110.0, 74]
            ],

            support: [98, 100],
            resistance: [110, 112]
        },


        energy: {
            category: "ENERGY & BASIC MATERIALS",
            symbol: "ENERGY · SCALE 100",
            title: "قطاع الطاقة والمواد الأساسية",

            description:
                "نموذج تعليمي لمتابعة القطاعات المرتبطة بدورات السلع العالمية وتأثير العرض والطلب على مناطق التجميع والتصريف.",

            trend:
                "مسار صاعد بعد تصحيح في مناطق الطلب",

            risk:
                "مراعاة تقلبات أسعار الطاقة والبتروكيماويات العالمية عند وضع مستويات وقف الخسارة.",

            points: [
                "ربط قراءة الشارت الفني بأساسيات هوامش الربحية التشغيلية.",
                "رصد نماذج الانعكاس السعري قرب مستويات الدعم الأسبوعية.",
                "تقييم نسبة العائد إلى المخاطرة قبل أي قرار استثماري."
            ],

            stats: {
                open: "108.4",
                high: "110.1",
                low: "107.2",
                close: "109.0",
                ma: "105.9"
            },

            candles: [
                [108.0, 109.5, 104.0, 105.0, 54],
                [105.0, 106.0, 101.5, 103.0, 60],
                [103.0, 104.0, 99.0, 100.0, 68],
                [100.0, 101.5, 97.0, 98.0, 75],
                [98.0, 101.0, 97.5, 100.5, 58],
                [100.5, 103.5, 99.8, 102.5, 61],
                [102.5, 105.0, 101.8, 104.0, 55],
                [104.0, 106.0, 103.2, 105.5, 52],
                [105.5, 107.5, 104.8, 106.8, 65],
                [106.8, 108.0, 105.5, 107.0, 48],
                [107.0, 109.5, 106.5, 108.8, 70],
                [108.8, 111.0, 108.0, 109.8, 73]
            ],

            support: [97, 99],
            resistance: [110, 112]
        }

    };


    /* =============================================
       03. INDICATORS STATE
    ============================================= */

    const indicators = {
        support: true,
        movingAverage: true,
        trend: true
    };

    const indicatorButtons = document.querySelectorAll(
        ".saudi-indicator"
    );


    /* =============================================
       04. ACTIVE SECTOR
    ============================================= */

    let activeSector = "tasi";


    /* =============================================
       05. UPDATE SECTOR CONTENT
    ============================================= */

    function updateSector(sectorName) {

        const sector = sectors[sectorName];

        if (!sector) return;

        activeSector = sectorName;

        // Update active tabs

        tabs.forEach(tab => {

            const active = tab.dataset.sector === sectorName;

            tab.classList.toggle("active", active);

            tab.setAttribute("aria-selected", String(active));

            tab.tabIndex = active ? 0 : -1;

        });


        // Update analysis card

        elements.category.textContent = sector.category;
        elements.description.textContent = sector.description;
        elements.trend.textContent = sector.trend;
        elements.risk.textContent = sector.risk;


        // Update analysis points

        elements.points.innerHTML = "";

        sector.points.forEach(point => {

            const li = document.createElement("li");

            li.textContent = point;

            elements.points.appendChild(li);

        });


        // Update chart title

        elements.symbol.textContent = sector.symbol;
        elements.title.textContent = sector.title;


        // Update market statistics

        elements.open.textContent = sector.stats.open;
        elements.high.textContent = sector.stats.high;
        elements.low.textContent = sector.stats.low;
        elements.close.textContent = sector.stats.close;
        elements.ma.textContent = sector.stats.ma;


        // Redraw chart

        drawChart();

    }


    /* =============================================
       06. TAB CLICK EVENTS
    ============================================= */

    tabs.forEach((tab, index) => {

        tab.addEventListener("click", () => {

            updateSector(tab.dataset.sector);

        });

        // Keyboard navigation

        tab.addEventListener("keydown", event => {

            if (
                event.key !== "ArrowLeft" &&
                event.key !== "ArrowRight"
            ) return;

            event.preventDefault();

            const direction =
                event.key === "ArrowLeft" ? 1 : -1;

            const nextIndex =
                (index + direction + tabs.length) % tabs.length;

            tabs[nextIndex].focus();

            tabs[nextIndex].click();

        });

    });


    /* =============================================
       07. CANVAS RESIZE
    ============================================= */

    function resizeCanvas() {

        const rect = canvas.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        drawChart();

    }


    /* =============================================
       08. DRAW CHART
    ============================================= */

    function drawChart() {

        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        if (!width || !height) return;

        const sector = sectors[activeSector];

        const data = sector.candles;

        ctx.clearRect(0, 0, width, height);

        ctx.fillStyle = "#0D1015";
        ctx.fillRect(0, 0, width, height);


        const padding = {
            top: 30,
            right: 60,
            bottom: 45,
            left: 20
        };

        const chartWidth =
            width - padding.left - padding.right;

        const chartHeight =
            height - padding.top - padding.bottom;

        const prices = data.flatMap(candle => [
            candle[1],
            candle[2]
        ]);

        const minPrice = Math.floor(
            Math.min(...prices, sector.support[0] - 1) - 1
        );

        const maxPrice = Math.ceil(
            Math.max(...prices, sector.resistance[1] + 1) + 1
        );

        const priceRange = maxPrice - minPrice;

        const priceToY = price =>
            padding.top +
            ((maxPrice - price) / priceRange) * chartHeight;

        const slotWidth = chartWidth / data.length;

        const candleWidth = Math.min(
            26,
            slotWidth * 0.42
        );

        const candleX = index =>
            padding.left + slotWidth * index + slotWidth / 2;


        /* GRID */

        ctx.strokeStyle = "rgba(255,255,255,0.06)";
        ctx.lineWidth = 1;

        ctx.font = "11px Arial";
        ctx.fillStyle = "#858993";
        ctx.textAlign = "left";

        const gridSteps = 5;

        for (let i = 0; i <= gridSteps; i++) {

            const price =
                minPrice + (priceRange / gridSteps) * i;

            const y = priceToY(price);

            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(width - padding.right, y);
            ctx.stroke();

            ctx.fillText(
                price.toFixed(1),
                width - padding.right + 8,
                y + 4
            );

        }


        /* SUPPORT & RESISTANCE */

        if (indicators.support) {

            const zones = [
                {
                    values: sector.resistance,
                    color: "rgba(213,180,93,0.12)",
                    border: "rgba(213,180,93,0.4)",
                    text: "#D5B45D",
                    label: "Resistance Zone"
                },
                {
                    values: sector.support,
                    color: "rgba(53,198,193,0.10)",
                    border: "rgba(53,198,193,0.4)",
                    text: "#35C6C1",
                    label: "Support Zone"
                }
            ];

            zones.forEach(zone => {

                const top = priceToY(zone.values[1]);
                const bottom = priceToY(zone.values[0]);

                ctx.fillStyle = zone.color;

                ctx.fillRect(
                    padding.left,
                    top,
                    chartWidth,
                    bottom - top
                );

                ctx.strokeStyle = zone.border;
                ctx.setLineDash([5, 4]);

                ctx.strokeRect(
                    padding.left,
                    top,
                    chartWidth,
                    bottom - top
                );

                ctx.setLineDash([]);

                ctx.fillStyle = zone.text;
                ctx.font = "11px Arial";
                ctx.textAlign = "left";

                ctx.fillText(
                    zone.label,
                    padding.left + 10,
                    top + 15
                );

            });

        }


        /* MOVING AVERAGE */

        if (indicators.movingAverage) {

            ctx.beginPath();

            ctx.strokeStyle = "#35C6C1";
            ctx.lineWidth = 2.5;

            data.forEach((candle, index) => {

                const start = Math.max(0, index - 3);

                const values = data
                    .slice(start, index + 1)
                    .map(item => (item[0] + item[3]) / 2);

                const average =
                    values.reduce((a, b) => a + b, 0) /
                    values.length;

                const x = candleX(index);
                const y = priceToY(average);

                if (index === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }

            });

            ctx.stroke();

        }


        /* TREND LINE */

        if (indicators.trend) {

            ctx.beginPath();

            ctx.strokeStyle = "rgba(210,215,225,0.65)";
            ctx.lineWidth = 1.5;
            ctx.setLineDash([6, 5]);

            ctx.moveTo(
                candleX(0),
                priceToY(data[0][3])
            );

            ctx.lineTo(
                candleX(data.length - 1),
                priceToY(data[data.length - 1][3])
            );

            ctx.stroke();

            ctx.setLineDash([]);

        }


        /* CANDLESTICKS */

        data.forEach((candle, index) => {

            const [open, high, low, close] = candle;

            const x = candleX(index);

            const openY = priceToY(open);
            const closeY = priceToY(close);
            const highY = priceToY(high);
            const lowY = priceToY(low);

            const bullish = close >= open;

            const color = bullish
                ? "#35C6C1"
                : "#D5B45D";


            // Wick

            ctx.beginPath();

            ctx.strokeStyle = color;
            ctx.lineWidth = 1.7;

            ctx.moveTo(x, highY);
            ctx.lineTo(x, lowY);

            ctx.stroke();


            // Body

            const bodyTop = Math.min(openY, closeY);

            const bodyHeight = Math.max(
                Math.abs(closeY - openY),
                2
            );

            ctx.fillStyle = bullish
                ? "#35C6C1"
                : "#0D1015";

            ctx.strokeStyle = color;
            ctx.lineWidth = 1.6;

            ctx.fillRect(
                x - candleWidth / 2,
                bodyTop,
                candleWidth,
                bodyHeight
            );

            ctx.strokeRect(
                x - candleWidth / 2,
                bodyTop,
                candleWidth,
                bodyHeight
            );

        });


        /* VOLUME BARS */

        const volumeBase = height - 18;

        const maxVolume = Math.max(
            ...data.map(candle => candle[4])
        );

        data.forEach((candle, index) => {

            const bullish = candle[3] >= candle[0];

            const barHeight =
                (candle[4] / maxVolume) * 30;

            ctx.fillStyle = bullish
                ? "rgba(53,198,193,0.22)"
                : "rgba(213,180,93,0.20)";

            ctx.fillRect(
                candleX(index) - candleWidth / 2,
                volumeBase - barHeight,
                candleWidth,
                barHeight
            );

        });


        /* WEEK LABELS */

        ctx.fillStyle = "#858993";
        ctx.font = "10px Arial";
        ctx.textAlign = "center";

        data.forEach((candle, index) => {

            if (index % 2 === 0) {

                ctx.fillText(
                    `أسبوع ${index + 1}`,
                    candleX(index),
                    height - 3
                );

            }

        });

    }


    /* =============================================
       09. INDICATOR BUTTONS
    ============================================= */

    const indicatorMap = {
        support: "support",
        "moving-average": "movingAverage",
        trend: "trend"
    };

    indicatorButtons.forEach(button => {

        const key = indicatorMap[button.dataset.indicator];

        if (!key) return;

        button.classList.toggle("active", indicators[key]);

        button.setAttribute(
            "aria-pressed",
            String(indicators[key])
        );

        button.addEventListener("click", () => {

            indicators[key] = !indicators[key];

            button.classList.toggle(
                "active",
                indicators[key]
            );

            button.setAttribute(
                "aria-pressed",
                String(indicators[key])
            );

            drawChart();

        });

    });


    /* =============================================
       10. INITIALIZATION
    ============================================= */

    if (typeof ResizeObserver !== "undefined") {

        const observer = new ResizeObserver(() => {
            resizeCanvas();
        });

        observer.observe(canvas.parentElement);

    } else {

        window.addEventListener("resize", resizeCanvas);

    }

    // Default sector

    updateSector("tasi");

    // Initial canvas sizing

    resizeCanvas();

});

/* =========================================
   SAHM AL-MOHAND
   US STOCK MARKET INTERACTIONS
========================================= */

(() => {
    "use strict";

    // =====================================
    // MARKET DATA
    // =====================================

    const usMarkets = {

        nasdaq: {
            symbol: "NASDAQ · SCALE 100",
            title: "مؤشر ناسداك (NASDAQ)",
            analysisTitle: "مؤشر ناسداك",
            description:
                "يعكس أداء كبرى شركات التقنية والذكاء الاصطناعي في السوق الأمريكي، ويتميز بحساسية عالية لنتائج الأرباح الفصلية وتوجهات عوائد السندات.",

            moving:
                "ثبات السعر أعلى المتوسط المتحرك التوضيحي (MA20)",

            momentum:
                "قراءة مؤشر القوة النسبية (RSI) ضمن نطاق الزخم المتوازن",

            economic:
                "مواسم الأرباح الفصلية وبيانات التضخم والفائدة الفيدرالية",

            open: "114.5",
            high: "117.6",
            low: "114.0",
            close: "116.8",
            ma: "113.8",

            support: 101,
            resistance: 116,

            candles: [
                [100, 103, 98, 102],
                [102, 106, 101, 105],
                [105, 107, 103, 104],
                [104, 109, 103, 108],
                [108, 111, 106, 110],
                [110, 112, 108, 109],
                [109, 111, 107, 108],
                [108, 113, 107, 112],
                [112, 116, 111, 115],
                [115, 118, 113, 117],
                [117, 119, 115, 116],
                [116, 119, 115, 118]
            ]
        },

        sp500: {
            symbol: "S&P 500 · SCALE 100",
            title: "مؤشر ستاندرد آند بورز 500",
            analysisTitle: "مؤشر S&P 500",

            description:
                "يتابع أداء مجموعة واسعة من الشركات الأمريكية الكبرى، ويعكس الاتجاه العام للسوق مع تنوع القطاعات الاقتصادية.",

            moving:
                "استقرار السعر أعلى المتوسط المتحرك التوضيحي (MA20)",

            momentum:
                "زخم إيجابي مع مراقبة مستويات التشبع الشرائي",

            economic:
                "قرارات الاحتياطي الفيدرالي وبيانات التضخم وأرباح الشركات",

            open: "108.2",
            high: "112.5",
            low: "107.6",
            close: "111.4",
            ma: "108.9",

            support: 100,
            resistance: 112,

            candles: [
                [100, 103, 98, 102],
                [102, 105, 101, 104],
                [104, 106, 102, 103],
                [103, 108, 102, 107],
                [107, 109, 105, 108],
                [108, 110, 106, 107],
                [107, 111, 106, 110],
                [110, 112, 108, 111],
                [111, 114, 110, 113],
                [113, 115, 111, 112],
                [112, 115, 111, 114],
                [114, 116, 112, 115]
            ]
        },

        dow: {
            symbol: "DOW JONES · SCALE 100",
            title: "مؤشر داو جونز الصناعي",
            analysisTitle: "مؤشر داو جونز",

            description:
                "يعكس أداء مجموعة من الشركات الأمريكية القيادية، ويتيح متابعة القطاعات الصناعية والمالية والاستهلاكية.",

            moving:
                "السعر يتحرك بالقرب من المتوسط المتحرك التوضيحي (MA20)",

            momentum:
                "زخم متوازن مع متابعة استمرارية الاتجاه",

            economic:
                "بيانات التوظيف والفائدة وأداء القطاعات الصناعية والمالية",

            open: "105.4",
            high: "109.8",
            low: "104.9",
            close: "108.7",
            ma: "106.2",

            support: 99,
            resistance: 109,

            candles: [
                [100, 103, 98, 101],
                [101, 104, 100, 103],
                [103, 105, 101, 102],
                [102, 106, 101, 105],
                [105, 108, 104, 107],
                [107, 109, 105, 106],
                [106, 108, 104, 105],
                [105, 109, 104, 108],
                [108, 111, 107, 110],
                [110, 112, 108, 109],
                [109, 112, 108, 111],
                [111, 113, 109, 112]
            ]
        }

    };


    // =====================================
    // DOM ELEMENTS
    // =====================================

    const canvas = document.getElementById("usCandlestickChart");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const usIndexCards =
        document.querySelectorAll(".us-index-card");

    const usIndicators =
        document.querySelectorAll(".us-indicator");

    const usElements = {
        symbol: document.getElementById("usChartSymbol"),
        title: document.getElementById("usChartTitle"),

        analysisSymbol:
            document.getElementById("usAnalysisSymbol"),

        analysisTitle:
            document.getElementById("usAnalysisTitle"),

        description:
            document.getElementById("usAnalysisDescription"),

        moving:
            document.getElementById("usMovingDescription"),

        momentum:
            document.getElementById("usMomentumDescription"),

        economic:
            document.getElementById("usEconomicDescription"),

        open: document.getElementById("usOpen"),
        high: document.getElementById("usHigh"),
        low: document.getElementById("usLow"),
        close: document.getElementById("usClose"),
        ma: document.getElementById("usMA")
    };


    // =====================================
    // STATE
    // =====================================

    let currentIndex = "nasdaq";

    const indicatorState = {
        support: true,
        "moving-average": true,
        trend: true
    };


    // =====================================
    // UPDATE MARKET INFORMATION
    // =====================================

    function updateUSMarket(indexName) {

        const market = usMarkets[indexName];

        if (!market) return;

        currentIndex = indexName;

        // Active index card

        usIndexCards.forEach(card => {

            const active =
                card.dataset.index === indexName;

            card.classList.toggle("active", active);

            card.setAttribute(
                "aria-pressed",
                String(active)
            );

        });


        // Update chart information

        usElements.symbol.textContent = market.symbol;
        usElements.title.textContent = market.title;

        // Update analysis card

        usElements.analysisSymbol.textContent =
            market.symbol.split(" · ")[0];

        usElements.analysisTitle.textContent =
            market.analysisTitle;

        usElements.description.textContent =
            market.description;

        usElements.moving.textContent =
            market.moving;

        usElements.momentum.textContent =
            market.momentum;

        usElements.economic.textContent =
            market.economic;


        // Update statistics

        usElements.open.textContent = market.open;
        usElements.high.textContent = market.high;
        usElements.low.textContent = market.low;
        usElements.close.textContent = market.close;
        usElements.ma.textContent = market.ma;


        // Redraw chart

        drawUSChart();

    }


    // =====================================
    // CANVAS RESPONSIVE SETUP
    // =====================================

    function resizeUSCanvas() {

        const rect = canvas.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        drawUSChart();
    }


    // =====================================
    // DRAW CHART
    // =====================================

    function drawUSChart() {

        const market = usMarkets[currentIndex];

        if (!market) return;

        const rect = canvas.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        if (!width || !height) return;

        ctx.clearRect(0, 0, width, height);

        const isMobile = width < 550;

        const padding = {
            top: 25,
            bottom: 55,
            left: isMobile ? 15 : 45,
            right: isMobile ? 42 : 65
        };

        const chartWidth =
            width - padding.left - padding.right;

        const chartHeight =
            height - padding.top - padding.bottom;

        const candles = market.candles;

        const values = candles.flat();

        const minValue = Math.min(...values) - 3;
        const maxValue = Math.max(...values) + 3;

        const range = maxValue - minValue;

        const y = value =>
            padding.top +
            ((maxValue - value) / range) * chartHeight;

        const x = index =>
            padding.left +
            (index + 0.5) *
            (chartWidth / candles.length);

        // Background

        ctx.fillStyle = "#0D1016";

        ctx.fillRect(0, 0, width, height);


        // =================================
        // GRID & PRICE SCALE
        // =================================

        ctx.font = "11px Arial";
        ctx.textAlign = "left";

        for (let i = 0; i <= 5; i++) {

            const value =
                maxValue - (range / 5) * i;

            const position = y(value);

            ctx.beginPath();

            ctx.strokeStyle = "rgba(255,255,255,0.055)";
            ctx.lineWidth = 1;

            ctx.setLineDash([3, 5]);

            ctx.moveTo(padding.left, position);
            ctx.lineTo(width - padding.right, position);

            ctx.stroke();

            ctx.setLineDash([]);

            ctx.fillStyle = "#818794";

            ctx.fillText(
                value.toFixed(1),
                width - padding.right + 8,
                position + 4
            );

        }


        // =================================
        // SUPPORT & RESISTANCE
        // =================================

        if (indicatorState.support) {

            const zones = [
                {
                    value: market.resistance,
                    color: "rgba(213,180,93,0.13)",
                    border: "rgba(213,180,93,0.45)",
                    label: "Resistance"
                },
                {
                    value: market.support,
                    color: "rgba(54,189,184,0.12)",
                    border: "rgba(54,189,184,0.4)",
                    label: "Support"
                }
            ];

            zones.forEach(zone => {

                const zoneY = y(zone.value);

                const zoneHeight = 32;

                ctx.fillStyle = zone.color;

                ctx.fillRect(
                    padding.left,
                    zoneY - zoneHeight / 2,
                    chartWidth,
                    zoneHeight
                );

                ctx.strokeStyle = zone.border;

                ctx.setLineDash([4, 4]);

                ctx.strokeRect(
                    padding.left,
                    zoneY - zoneHeight / 2,
                    chartWidth,
                    zoneHeight
                );

                ctx.setLineDash([]);

                ctx.fillStyle = zone.border;

                ctx.font = isMobile ? "9px Arial" : "11px Arial";

                ctx.textAlign = "left";

                ctx.fillText(
                    zone.label,
                    padding.left + 10,
                    zoneY + 4
                );

            });

        }


        // =================================
        // VOLUME BARS
        // =================================

        const volumeBase = height - 24;

        candles.forEach((candle, index) => {

            const bullish = candle[3] >= candle[0];

            const barWidth = Math.min(
                isMobile ? 14 : 23,
                chartWidth / candles.length * 0.55
            );

            const barHeight =
                12 + ((index * 7 + 13) % 22);

            ctx.fillStyle = bullish
                ? "rgba(54,189,184,0.20)"
                : "rgba(213,180,93,0.20)";

            ctx.fillRect(
                x(index) - barWidth / 2,
                volumeBase - barHeight,
                barWidth,
                barHeight
            );

        });


        // =================================
        // MOVING AVERAGE
        // =================================

        if (indicatorState["moving-average"]) {

            const movingValues = candles.map(
                (candle, index) => {

                    const start = Math.max(0, index - 3);

                    const previous = candles.slice(
                        start,
                        index + 1
                    );

                    return previous.reduce(
                        (sum, item) => sum + item[3],
                        0
                    ) / previous.length;

                }
            );

            ctx.beginPath();

            ctx.strokeStyle = "#D5B45D";
            ctx.lineWidth = 2.2;
            ctx.lineJoin = "round";

            movingValues.forEach((value, index) => {

                if (index === 0) {
                    ctx.moveTo(x(index), y(value));
                } else {
                    ctx.lineTo(x(index), y(value));
                }

            });

            ctx.stroke();

        }


        // =================================
        // TREND LINE
        // =================================

        if (indicatorState.trend) {

            ctx.beginPath();

            ctx.strokeStyle = "rgba(210,215,225,0.55)";
            ctx.lineWidth = 1.2;

            ctx.setLineDash([6, 5]);

            ctx.moveTo(
                x(0),
                y(candles[0][2] - 1)
            );

            ctx.lineTo(
                x(candles.length - 1),
                y(candles[candles.length - 1][3] - 1)
            );

            ctx.stroke();

            ctx.setLineDash([]);

        }


        // =================================
        // CANDLESTICKS
        // =================================

        candles.forEach((candle, index) => {

            const [open, high, low, close] = candle;

            const bullish = close >= open;

            const candleColor = bullish
                ? "#36BDB8"
                : "#D5B45D";

            const centerX = x(index);

            const candleWidth = Math.min(
                isMobile ? 12 : 24,
                chartWidth / candles.length * 0.42
            );

            const openY = y(open);
            const closeY = y(close);

            const highY = y(high);
            const lowY = y(low);

            // Wick

            ctx.beginPath();

            ctx.strokeStyle = candleColor;
            ctx.lineWidth = 1.5;

            ctx.moveTo(centerX, highY);
            ctx.lineTo(centerX, lowY);

            ctx.stroke();

            // Body

            ctx.fillStyle = bullish
                ? candleColor
                : "#0D1016";

            ctx.strokeStyle = candleColor;
            ctx.lineWidth = 1.5;

            const bodyY = Math.min(openY, closeY);

            const bodyHeight = Math.max(
                Math.abs(closeY - openY),
                3
            );

            ctx.beginPath();

            ctx.rect(
                centerX - candleWidth / 2,
                bodyY,
                candleWidth,
                bodyHeight
            );

            ctx.fill();
            ctx.stroke();

        });


        // =================================
        // X AXIS LABELS
        // =================================

        ctx.font = "10px Arial";
        ctx.fillStyle = "#858B95";
        ctx.textAlign = "center";

        candles.forEach((candle, index) => {

            if (index % 2 !== 0 && !isMobile) return;

            ctx.fillText(
                `جلسة ${index + 1}`,
                x(index),
                height - 7
            );

        });

    }


    // =====================================
    // INDEX CARD EVENTS
    // =====================================

    usIndexCards.forEach(card => {

        card.addEventListener("click", () => {

            updateUSMarket(card.dataset.index);

        });

    });


    // =====================================
    // INDICATOR BUTTON EVENTS
    // =====================================

    usIndicators.forEach(button => {

        button.setAttribute(
            "aria-pressed",
            String(button.classList.contains("active"))
        );

        button.addEventListener("click", () => {

            const indicator = button.dataset.usIndicator;

            if (!(indicator in indicatorState)) return;

            indicatorState[indicator] =
                !indicatorState[indicator];

            button.classList.toggle(
                "active",
                indicatorState[indicator]
            );

            button.setAttribute(
                "aria-pressed",
                String(indicatorState[indicator])
            );

            drawUSChart();

        });

    });


    // =====================================
    // RESIZE OBSERVER
    // =====================================

    if ("ResizeObserver" in window) {

        const observer = new ResizeObserver(() => {
            resizeUSCanvas();
        });

        observer.observe(canvas.parentElement);

    } else {

        window.addEventListener(
            "resize",
            resizeUSCanvas
        );

    }


    // =====================================
    // INITIALIZE
    // =====================================

    resizeUSCanvas();

    updateUSMarket("nasdaq");

})();
