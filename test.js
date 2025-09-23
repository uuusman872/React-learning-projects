    /itter|x)\.com/;
    let $t;

    async function Kt(e, t) {
    $t =
        $t ||
        new Promise((e) => {
        n.e("ondemand.s")
            .then(n.bind(n, 355072))
            .then((t) => e(t.default()));
        });

    const o = await $t;
    return await o(e, t);
    }

    function Xt(e) {
    return async (t, n) => {
        if (!Wt.test(t.host)) return n(t);

        const o = Object.assign({}, t);
        if (e.isTrue("rweb_client_transaction_id_enabled")) {
        const { method: e, path: n } = t;
        try {
            t.host.includes("jf.x.com")
            ? (o.headers["x-client-transaction-id"] = await Kt("jf", "PATCH"))
            : (o.headers["x-client-transaction-id"] = await Kt(
                function (e) {
                    return (e || "").split("?")[0].trim();
                }(n),
                e
                ));
        } catch (e) {
            o.headers["x-client-transaction-id"] = btoa(`e:${e}`);
        }
        }
        return n(o);
    };
    }

    var Qt = n(662673),
    Jt = n(710006),
    Yt = n(880942);

    const en = [
        "/1.1/help/settings.json",
        "/1.1/live_pipeline",
        "/1.1/account",
        "/1.1/attribution",
        "/1.1/onboarding",
        "/1.1/guest/activate.json"
    ],
    tn =
        ({ featureSwitches: e, store: t }) =>
        (n, o) => {
        if (!Yt.Qb(t.getState())) return o(n);
        if (((r = n.path), en.some((e) => r.includes(e)))) return o(n);
        var r;

        if (!e.isTrue("responsive_web_api_transition_enabled")) return o(n);
        if (
            "https://api.twitter.com" !== n.host &&
            "https://api.x.com" !== n.host
        )
            return o(n);
        if (n.headers["x-act-as-user-id"]) return o(n);
        if (!(0, Jt.ej)({ cookieName: Qt.qj, featureSwitches: e })) return o(n);

        const a = `/i/api${n.path}`,
            i = window.location.origin + a;

        return o(Object.assign({}, n, { host: window.location.origin, path: a, uri: i }));
        };

    n(821515);

    var nn = n(305950),
    on = n(977176),
    rn = n(315414),
    an = n(580340);

    function sn() {
    const e = {};
    return (t, n) => {
        if ("GET" === t.method || t.path.includes(an.P)) {
        const o = (0, nn.X)(t.params),
            r = [t.uri, o].filter(Boolean).join("?");

        let a = e[r];
        a || (a = e[r] = new Map());

        for (const [e, n] of a) {
            if (
            (0, on.Z)((0, rn.Z)(e, ["x-client-transaction-id"]),
            (0, rn.Z)(t.headers, ["x-client-transaction-id"]))
            )
            return n;
        }

        const i = n(t).finally(() => {
            a.delete(t.headers);
            0 === a.size && delete e[r];
        });

        return a.set(t.headers, i), i;
        }
        return n(t);
    };
    }

    var dn = n(154416),
    ln = n(795253);

    function cn(e) {
    return (t, n) => (
        e && !(0, ln.Mb)(t) && Object.assign(t.headers, (0, dn.L)(e)), n(t)
    );
    }

    var un = n(947194);

    const mn = ["https://grok-api.gcp.mouseion.dev", "https://grok.com"],
    hn = (e, t) => (
        mn.includes(e.host) && delete e.headers.authorization, t(e)
    );

    var pn = n(468811),
    bn = n.n(pn);

    const _n = "https://grok.x.com";

    n(574858);

    var fn = n(776572),
    gn = n(744862),
    yn = (n(285371), n(313421)),
    vn = n(334911),
    wn = n.n(vn),
    Dn = n(834406);

    const Mn = ["resetTime"],
    Sn = 9e3,
    Cn = (e, t) =>
        t
        .withEndpoint(an.Z)
        .requestGuestToken()
        .catch((e) => {})
        .then(({ guest_token: e = "" } = {}) => {
            const t = e ? Sn : 0,
            n = (0, Jt.fO)(Qt.Ip, e, { maxAge: t });
            return (window.document.cookie = n), e;
        })
        .then((e) => ({ token: e, expireTime: Date.now() + 9e6 }));

    class An {
    constructor({ capacity: e = 1 / 0, token: t } = {}) {
        this.freeTokens = [];
        this.waitingTokens = [];
        t && this.freeTokens.push({ token: t, expireTime: Date.now() + 9e6 });
        this.capacity = e;
    }

    toJSON() {
        return {
        capacity: this.capacity,
        freeTokens: this.freeTokens.length,
        waitingTokens: this.waitingTokens.length
        };
    }

    get(e, t) {
        for (; this.freeTokens[0] && !this.freeTokens[0].token; )
        this.freeTokens.shift();

        if (this.freeTokens.length > 0)
        return Promise.resolve(this.freeTokens[0]);

        const n = Date.now();

        for (; n > (null == (o = this.waitingTokens[0]) ? void 0 : o.expireTime); ) {
        var o;
        this.waitingTokens.shift();
        }

        const r = this.waitingTokens[0] || {},
        { resetTime: a } = r,
        i = (0, Y.Z)(r, Mn);

        if (n > a) return this.waitingTokens.shift(), Promise.resolve(i);

        if ("true" === Dn.env.SSR_FILL_API_FIXTURES) {
        const n = !0 === (null == e ? void 0 : e.get("x-tfe-tv-session"));
        return wn()(
            "https://api.twitter.com/1.1/guest/activate.json" +
            ("true" === Dn.env.SSR_FILL_API_FIXTURES
                ? "?skip_gt_rate_limit=true"
                : ""),
            { method: "POST", body: "", headers: { authorization: (0, Qt.Oj)(n) } }
        )
            .then((e) =>
            200 === e.status
                ? e
                    .json()
                    .then(({ guest_token: e } = {}) =>
                    e ? { token: e, expireTime: Date.now() + 9e6 } : Promise.reject(new Error)
                    )
                : Promise.reject(new Error)
            )
            .catch(() => Cn(0, t));
        }

        return Cn(0, t);
    }
    }

    const kn = (e) => (() => {
        const e = yn.parse(window.document.cookie)[Qt.Ip];
        return e ? new An({ token: e }) : new An();
    })(),
    Tn = (e, t) => {
        const n = kn(),
        o = (r, a) =>
            r.headers["x-twitter-auth-type"] || r.path.includes(an.P)
            ? a(r)
            : n.get(e, t()).then((e) => {
                const t = Object.assign({}, r);
                e.token && (r.headers["x-guest-token"] = e.token);

                let i = {};
                return a(r)
                    .then(
                    (e) => ((i = e.headers), e),
                    (n) => {
                        const r = (0, gn.VZ)(n, gn.ZP.BadGuestToken);
                        if (n instanceof fn.Z && !r)
                        i = Object.assign({}, n.responseHeaders);
                        else if (r) return (e.token = ""), o(t, a);
                        return Promise.reject(n);
                    }
                    )
                    .finally(() => {
                    if (
                        e.token &&
                        n.freeTokens.length + n.waitingTokens.length < n.capacity
                    )
                        if ("x-rate-limit-remaining" in i)
                        if (Number(i["x-rate-limit-remaining"]) <= 1) {
                            const t =
                            1e3 * Number(i["x-rate-limit-reset"]) + 1e4;
                            n.waitingTokens.splice(
                            n.waitingTokens.findLastIndex(
                                ({ resetTime: e }) => e <= t
                            ) + 1,
                            0,
                            Object.assign({}, e, { resetTime: t })
                            );
                        } else n.freeTokens.push(e);
                        else n.freeTokens.push(e);
                    });
                });
        return o;
    };

    const En = (e, t) => {
    var n, o;
    if (
        !e.path.startsWith("/1.1/jot/client_event") ||
        !e.path.startsWith("/1.1/graphql/user_flow") ||
        null == (n = e.params) ||
        !n.keepalive
    )
        return t(e);

    const { data: r = "", headers: a } = e,
        i = e.path.startsWith("/1.1/graphql/user_flow")
        ? `${window.location.origin}/i/api/1.1/graphql/user_flow.json`
        : `${window.location.origin}/i/api/1.1/jot/client_event.json`,
        s = new URLSearchParams(r);

    return Promise.resolve(
        (null == (o = window.navigator) || null == o.sendBeacon
        ? void 0
        : o.sendBeacon(
            i,
            new Blob(
                [(s.append("adsImpressionId", a["x-client-transaction-id"]), s)],
                { type: "application/x-www-form-urlencoded; charset=UTF-8" }
            )
            )) ||
        fetch(i, {
            credentials: "include",
            headers: a,
            method: "post",
            keepalive: !0,
            body: new Blob([s], {
            type: "application/x-www-form-urlencoded; charset=UTF-8"
            })
        })
            .then((e) => e.text())
            .catch(kt.Z)
    ).then(() => ({ request: e, status: 200, headers: {}, body: "" }));
    };

    var Pn = n(153607);

    function xn(e) {
    return (t, n) => {
        if (
        "https://api.x.com" === t.host ||
        "https://api.twitter.com" === t.host ||
        "https://caps.twitter.com" === t.host ||
        "https://caps.x.com" === t.host
        ) {
        const n = e(),
            o = (0, Yt.F5)(n.getState());
        o && (t.headers["x-twitter-client-language"] = (0, Pn.o)(o));
        }
        return n(t);
    };
    }

    var Rn = n(601621);

    const In = (e, t) =>
        (0, Rn.fH)("prod") || !window.__INJECTED_FILTER__ ? t(e) : window.__INJECTED_FILTER__(e, t),
    On = [
        "cookie",
        "dtab-local",
        "user-agent",
        "referer",
        "x-b3-spanid",
        "x-b3-traceid",
        "x-client-transaction-id",
        "x-twitter-ip-"
    ];
