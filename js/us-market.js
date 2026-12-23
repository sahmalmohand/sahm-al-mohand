
/* =====================================================
   SAHM AL-MOHAND | US STOCK MARKET SYSTEM
   Index switching + Candlestick chart + Indicators
   Educational sample data only — NOT live market data.
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const canvas = document.getElementById("usCandlestickChart");
    const indexCards = [...document.querySelectorAll(".us-index-card")];
    const indicatorButtons = [...document.querySelectorAll(".us-indicator")];

    if (!canvas) {
        console.error("US Market: #usCandlestickChart was not found.");
        return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
        console.error("US Market: 2D canvas is not supported.");
        return;
    }

    const get = id => document.getElementById(id);
    const elements = {
        symbol: get("usChartSymbol"),
        title: get("usChartTitle"),
        analysisSymbol: get("usAnalysisSymbol"),
        analysisTitle: get("usAnalysisTitle"),
        description: get("usAnalysisDescription"),
        moving: get("usMovingDescription"),
        momentum: get("usMomentumDescription"),
        economic: get("usEconomicDescription"),
        open: get("usOpen"),
        high: get("usHigh"),
        low: get("usLow"),
        close: get("usClose"),
        ma: get("usMA")
    };

    const markets = {
        nasdaq: {
            symbol: "NASDAQ · SCALE 100",
            title: "مؤشر ناسداك (NASDAQ)",
            analysisSymbol: "NASDAQ",
            analysisTitle: "مؤشر ناسداك",
            description: "يعكس أداء كبرى شركات التقنية والذكاء الاصطناعي في السوق الأمريكي، ويتأثر بنتائج الأرباح الفصلية وتوجهات عوائد السندات.",
            moving: "ثبات السعر أعلى المتوسط المتحرك التوضيحي (MA20).",
            momentum: "قراءة تعليمية للزخم ضمن نطاق متوازن مع مراقبة مناطق التشبع.",
            economic: "مواسم الأرباح الفصلية وبيانات التضخم وقرارات الفائدة الفيدرالية.",
            stats: {
                open: "114.5",
                high: "117.6",
                low: "114.0",
                close: "116.8",
                ma: "113.8"
            },
            support: [100, 102],
            resistance: [115, 117],
            candles: [
                [100,103,98,102,38],
                [102,106,101,105,45],
                [105,107,103,104,41],
                [104,109,103,108,52],
                [108,110,106,107,48],
                [107,109,105,106,44],
                [106,112,105,111,60],
                [111,114,109,113,66],
                [113,116,112,115,72],
                [115,118,113,116,75],
                [116,117,114,115,58],
                [115,118,114,117,81]
            ]
        },

        sp500: {
            symbol: "S&P 500 · SCALE 100",
            title: "مؤشر ستاندرد آند بورز 500",
            analysisSymbol: "S&P 500",
            analysisTitle: "مؤشر S&P 500",
            description: "يقيس أداء مجموعة من أكبر الشركات الأمريكية، ويعكس صورة أوسع عن أداء السوق عبر قطاعات اقتصادية متنوعة.",
            moving: "استقرار السعر أعلى المتوسط المتحرك التوضيحي.",
            momentum: "زخم إيجابي مع ضرورة متابعة احتمالات التشبع الشرائي.",
            economic: "قرارات الاحتياطي الفيدرالي وبيانات التضخم ونتائج الشركات.",
            stats: {
                open: "110.2",
                high: "114.8",
                low: "109.9",
                close: "113.6",
                ma: "110.9"
            },
            support: [99, 101],
            resistance: [112, 114],
            candles: [
                [98,101,97,100,35],
                [100,103,99,102,42],
                [102,104,100,101,39],
                [101,106,100,105,50],
                [105,107,103,104,46],
                [104,106,102,103,43],
                [103,108,102,107,57],
                [107,110,105,109,61],
                [109,112,108,111,68],
                [111,114,110,113,74],
                [113,114,111,112,55],
                [112,115,111,114,79]
            ]
        },

        dow: {
            symbol: "DOW JONES · SCALE 100",
            title: "مؤشر داو جونز الصناعي",
            analysisSymbol: "DOW JONES",
            analysisTitle: "مؤشر داو جونز",
            description: "يتابع أداء 30 شركة أمريكية قيادية، ويعكس تحركات عدد من الشركات الكبرى والقطاعات التقليدية.",
            moving: "المسار السعري أعلى المتوسط المتحرك التوضيحي.",
            momentum: "زخم تدريجي مع تذبذبات سعرية ضمن النطاق الموضح.",
            economic: "نتائج الشركات الصناعية وبيانات النمو والتوظيف والاقتصاد الأمريكي.",
            stats: {
                open: "108.5",
                high: "112.7",
                low: "107.8",
                close: "111.4",
                ma: "108.9"
            },
            support: [98, 100],
            resistance: [110, 112],
            candles: [
                [99,102,98,101,34],
                [101,104,100,103,40],
                [103,105,101,102,37],
                [102,106,101,105,48],
                [105,108,104,107,53],
                [107,108,105,106,45],
                [106,109,104,108,50],
                [108,111,107,110,59],
                [110,112,108,109,46],
                [109,113,108,112,65],
                [112,113,110,111,52],
                [111,114,110,113,70]
            ]
        }
    };

    let activeMarket = "nasdaq";

    const indicators = {
        support: true,
        movingAverage: true,
        trend: true
    };

    let chartWidth = 0;
    let chartHeight = 0;
    let candlePositions = [];
    let resizeObserver = null;

    const COLORS = {
        background: "#0D1016",
        grid: "rgba(255,255,255,0.07)",
        text: "#858C98",
        bullish: "#36BDB8",
        bearish: "#D5B45D",
        movingAverage: "#D5B45D",
        trend: "rgba(230,230,230,0.65)"
    };

    function setText(element, value) {
        if (element) element.textContent = value;
    }

    function calculateMovingAverage(candles, period = 4) {
        return candles.map((_, index) => {
            const start = Math.max(0, index - period + 1);
            const closes = candles.slice(start, index + 1).map(candle => candle[3]);
            return closes.reduce((sum, value) => sum + value, 0) / closes.length;
        });
    }

    function priceToYFactory(minPrice, maxPrice, top, height) {
        const range = maxPrice - minPrice || 1;
        return price => top + ((maxPrice - price) / range) * height;
    }

    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        chartWidth = rect.width;
        chartHeight = rect.height;

        canvas.width = Math.round(chartWidth * dpr);
        canvas.height = Math.round(chartHeight * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        drawChart();
    }

    function drawZone(range, fill, stroke, label, priceToY, left, width) {
        const top = priceToY(range[1]);
        const bottom = priceToY(range[0]);
        const zoneTop = Math.min(top, bottom);
        const zoneHeight = Math.max(2, Math.abs(bottom - top));

        ctx.fillStyle = fill;
        ctx.fillRect(left, zoneTop, width, zoneHeight);

        ctx.save();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 4]);
        ctx.strokeRect(left, zoneTop, width, zoneHeight);
        ctx.setLineDash([]);

        ctx.fillStyle = stroke;
        ctx.font = "11px Arial";
        ctx.textAlign = "left";
        ctx.fillText(label, left + 8, zoneTop + 14);
        ctx.restore();
    }

    function drawChart() {
        if (!chartWidth || !chartHeight) return;

        const market = markets[activeMarket];
        if (!market || !market.candles?.length) return;

        const data = market.candles;
        const padding = {
            top: 30,
            right: 62,
            bottom: 55,
            left: 22
        };

        const plotLeft = padding.left;
        const plotTop = padding.top;
        const plotWidth = Math.max(10, chartWidth - padding.left - padding.right);
        const plotHeight = Math.max(10, chartHeight - padding.top - padding.bottom);

        ctx.clearRect(0, 0, chartWidth, chartHeight);
        ctx.fillStyle = COLORS.background;
        ctx.fillRect(0, 0, chartWidth, chartHeight);

        const prices = data.flatMap(candle => [candle[1], candle[2]]);
        const minPrice = Math.floor(Math.min(...prices, market.support[0]) - 2);
        const maxPrice = Math.ceil(Math.max(...prices, market.resistance[1]) + 2);
        const priceToY = priceToYFactory(minPrice, maxPrice, plotTop, plotHeight);

        const slotWidth = plotWidth / data.length;
        const candleWidth = Math.max(4, Math.min(22, slotWidth * 0.42));
        const candleX = index => plotLeft + slotWidth * index + slotWidth / 2;

        // Grid and right-side price scale
        ctx.save();
        ctx.strokeStyle = COLORS.grid;
        ctx.lineWidth = 1;
        ctx.fillStyle = COLORS.text;
        ctx.font = "11px Arial";
        ctx.textAlign = "left";

        for (let i = 0; i <= 5; i++) {
            const price = maxPrice - ((maxPrice - minPrice) / 5) * i;
            const y = priceToY(price);

            ctx.beginPath();
            ctx.moveTo(plotLeft, y);
            ctx.lineTo(chartWidth - padding.right, y);
            ctx.stroke();

            ctx.fillText(price.toFixed(1), chartWidth - padding.right + 8, y + 4);
        }
        ctx.restore();

        // Support and resistance zones
        if (indicators.support) {
            drawZone(
                market.resistance,
                "rgba(213,180,93,0.10)",
                "rgba(213,180,93,0.78)",
                "Resistance",
                priceToY,
                plotLeft,
                plotWidth
            );

            drawZone(
                market.support,
                "rgba(54,189,184,0.10)",
                "rgba(54,189,184,0.82)",
                "Support",
                priceToY,
                plotLeft,
                plotWidth
            );
        }

        // Moving average
        if (indicators.movingAverage) {
            const averages = calculateMovingAverage(data);

            ctx.save();
            ctx.beginPath();
            ctx.strokeStyle = COLORS.movingAverage;
            ctx.lineWidth = 2.2;

            averages.forEach((value, index) => {
                const x = candleX(index);
                const y = priceToY(value);

                if (index === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            });

            ctx.stroke();
            ctx.restore();
        }

        // Trend line
        if (indicators.trend) {
            ctx.save();
            ctx.beginPath();
            ctx.strokeStyle = COLORS.trend;
            ctx.lineWidth = 1.4;
            ctx.setLineDash([6, 5]);

            ctx.moveTo(candleX(0), priceToY(data[0][3]));
            ctx.lineTo(
                candleX(data.length - 1),
                priceToY(data[data.length - 1][3])
            );

            ctx.stroke();
            ctx.restore();
        }

        // Volume bars
        const maxVolume = Math.max(...data.map(candle => candle[4] || 1));
        const volumeBase = chartHeight - 25;

        data.forEach((candle, index) => {
            const bullish = candle[3] >= candle[0];
            const volumeHeight = ((candle[4] || 1) / maxVolume) * 25;

            ctx.fillStyle = bullish
                ? "rgba(54,189,184,0.20)"
                : "rgba(213,180,93,0.18)";

            ctx.fillRect(
                candleX(index) - candleWidth / 2,
                volumeBase - volumeHeight,
                candleWidth,
                volumeHeight
            );
        });

        // Candlesticks
        candlePositions = [];

        data.forEach((candle, index) => {
            const [open, high, low, close] = candle;

            const x = candleX(index);
            const openY = priceToY(open);
            const closeY = priceToY(close);
            const highY = priceToY(high);
            const lowY = priceToY(low);

            const bullish = close >= open;
            const color = bullish ? COLORS.bullish : COLORS.bearish;

            const bodyTop = Math.min(openY, closeY);
            const bodyHeight = Math.max(2, Math.abs(closeY - openY));

            // Wick
            ctx.beginPath();
            ctx.strokeStyle = color;
            ctx.lineWidth = 1.6;
            ctx.moveTo(x, highY);
            ctx.lineTo(x, lowY);
            ctx.stroke();

            // Candle body
            if (bullish) {
                ctx.fillStyle = color;
                ctx.fillRect(
                    x - candleWidth / 2,
                    bodyTop,
                    candleWidth,
                    bodyHeight
                );
            } else {
                ctx.fillStyle = COLORS.background;
                ctx.strokeStyle = color;
                ctx.lineWidth = 1.5;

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
            }

            candlePositions.push({ x, open, high, low, close });
        });

        // Session labels
        ctx.save();
        ctx.fillStyle = COLORS.text;
        ctx.font = "10px Arial";
        ctx.textAlign = "center";

        data.forEach((_, index) => {
            if (index % 2 === 0) {
                ctx.fillText(
                    `جلسة ${index + 1}`,
                    candleX(index),
                    chartHeight - 5
                );
            }
        });

        ctx.restore();
    }

    function updateMarket(marketName) {
        const market = markets[marketName];
        if (!market) return;

        activeMarket = marketName;

        setText(elements.symbol, market.symbol);
        setText(elements.title, market.title);
        setText(elements.analysisSymbol, market.analysisSymbol);
        setText(elements.analysisTitle, market.analysisTitle);
        setText(elements.description, market.description);
        setText(elements.moving, market.moving);
        setText(elements.momentum, market.momentum);
        setText(elements.economic, market.economic);

        // Update statistics
        setText(elements.open, market.stats.open);
        setText(elements.high, market.stats.high);
        setText(elements.low, market.stats.low);
        setText(elements.close, market.stats.close);
        setText(elements.ma, market.stats.ma);

        // Update active market card
        indexCards.forEach(card => {
            const active = card.dataset.index === marketName;

            card.classList.toggle("active", active);
            card.setAttribute("aria-pressed", String(active));
        });

        // Redraw chart
        resizeCanvas();
    }

    // =========================================
    // INDEX SELECTION BUTTONS
    // =========================================

    indexCards.forEach(card => {
        card.addEventListener("click", () => {
            updateMarket(card.dataset.index);
        });
    });

    // =========================================
    // INDICATOR BUTTONS
    // =========================================

    const indicatorMap = {
        support: "support",
        "moving-average": "movingAverage",
        trend: "trend"
    };

    indicatorButtons.forEach(button => {
        const stateKey = indicatorMap[button.dataset.usIndicator];

        if (!stateKey) return;

        button.setAttribute(
            "aria-pressed",
            String(indicators[stateKey])
        );

        button.addEventListener("click", () => {
            indicators[stateKey] = !indicators[stateKey];

            const active = indicators[stateKey];

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

            drawChart();
        });
    });

    // =========================================
    // CANDLE INTERACTION
    // =========================================

    canvas.addEventListener("mousemove", event => {
        if (!candlePositions.length) return;

        const rect = canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;

        const closest = candlePositions.reduce((best, candle) => {
            return Math.abs(candle.x - mouseX) < Math.abs(best.x - mouseX)
                ? candle
                : best;
        }, candlePositions[0]);

        canvas.title =
            `Open: ${closest.open} | High: ${closest.high} | ` +
            `Low: ${closest.low} | Close: ${closest.close}`;
    });

    // =========================================
    // RESPONSIVE CHART
    // =========================================

    if ("ResizeObserver" in window) {
        resizeObserver = new ResizeObserver(resizeCanvas);
        resizeObserver.observe(canvas.parentElement || canvas);
    } else {
        window.addEventListener("resize", resizeCanvas);
    }

    // =========================================
    // INITIALIZE APPLICATION
    // =========================================

    indicatorButtons.forEach(button => {
        const stateKey = indicatorMap[button.dataset.usIndicator];

        if (!stateKey) return;

        button.classList.toggle(
            "active",
            indicators[stateKey]
        );

        button.setAttribute(
            "aria-pressed",
            String(indicators[stateKey])
        );
    });

    // Start with NASDAQ selected
    updateMarket("nasdaq");

    console.log(
        "SAHM AL-MOHAND | US MARKET SYSTEM INITIALIZED"
    );

});

