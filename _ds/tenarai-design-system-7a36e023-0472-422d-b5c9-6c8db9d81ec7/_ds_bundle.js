/* @ds-bundle: {"format":4,"namespace":"TenaraiDesignSystem_7a36e0","components":[{"name":"EventCard","sourcePath":"components/content/EventCard.jsx"},{"name":"JobCard","sourcePath":"components/content/JobCard.jsx"},{"name":"NewsItem","sourcePath":"components/content/NewsItem.jsx"},{"name":"PersonCard","sourcePath":"components/content/PersonCard.jsx"},{"name":"QuoteBlock","sourcePath":"components/content/QuoteBlock.jsx"},{"name":"SolutionCard","sourcePath":"components/content/SolutionCard.jsx"},{"name":"StatBlock","sourcePath":"components/content/StatBlock.jsx"},{"name":"ArrowLink","sourcePath":"components/core/ArrowLink.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"DiagonalArrow","sourcePath":"components/core/DiagonalArrow.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Logo","sourcePath":"components/core/Logo.jsx"},{"name":"SectionHeading","sourcePath":"components/core/SectionHeading.jsx"},{"name":"MediaFrame","sourcePath":"components/layout/MediaFrame.jsx"},{"name":"PartnerStrip","sourcePath":"components/layout/PartnerStrip.jsx"},{"name":"RainField","sourcePath":"components/layout/RainField.jsx"},{"name":"SiteFooter","sourcePath":"components/layout/SiteFooter.jsx"},{"name":"SiteHeader","sourcePath":"components/layout/SiteHeader.jsx"}],"sourceHashes":{"components/content/EventCard.jsx":"b38df30b559a","components/content/JobCard.jsx":"0c815ee90963","components/content/NewsItem.jsx":"0c0102f57c9c","components/content/PersonCard.jsx":"c02b1af96cfe","components/content/QuoteBlock.jsx":"5778dfcf142c","components/content/SolutionCard.jsx":"804aacbf6ece","components/content/StatBlock.jsx":"09bef7d669bf","components/core/ArrowLink.jsx":"df996ff74199","components/core/Button.jsx":"40e6ad15e7e1","components/core/DiagonalArrow.jsx":"1d7449536e03","components/core/Eyebrow.jsx":"6d5f2b279336","components/core/Logo.jsx":"9c8a605b483a","components/core/SectionHeading.jsx":"2d80d3b1853f","components/layout/MediaFrame.jsx":"693dc92dab38","components/layout/PartnerStrip.jsx":"3fc537f77515","components/layout/RainField.jsx":"49af746cb5e8","components/layout/SiteFooter.jsx":"50bb59d49f9e","components/layout/SiteHeader.jsx":"8d27352b15c4","ui_kits/website/App.jsx":"60ed48e1062f","ui_kits/website/CareersScreen.jsx":"686e78c884c6","ui_kits/website/GetStartedScreen.jsx":"ac52493f9531","ui_kits/website/HomeScreen.jsx":"badc3f0c2f5f","ui_kits/website/LeadershipScreen.jsx":"159ce77efd89","ui_kits/website/data.js":"349ffd2ddd3f"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.TenaraiDesignSystem_7a36e0 = window.TenaraiDesignSystem_7a36e0 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/content/QuoteBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Full-width customer quote: large regular headline, hairline, attribution. */
function QuoteBlock({
  quote,
  name,
  title: role,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: "var(--tn-space-10)",
      maxWidth: 1100,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontSize: "var(--tn-size-h2)",
      fontWeight: "var(--tn-weight-regular)",
      lineHeight: "var(--tn-leading-heading)",
      letterSpacing: "var(--tn-tracking-heading)",
      color: "var(--tn-text)",
      textWrap: "balance"
    }
  }, quote), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--tn-space-2)",
      paddingTop: "var(--tn-space-6)",
      borderTop: "1px solid var(--tn-border)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--tn-size-body-sm)",
      color: "var(--tn-text)"
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--tn-size-caption)",
      letterSpacing: "var(--tn-tracking-label)",
      textTransform: "uppercase",
      color: "var(--tn-text-faint)"
    }
  }, role)));
}
Object.assign(__ds_scope, { QuoteBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/QuoteBlock.jsx", error: String((e && e.message) || e) }); }

// components/content/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Proof-point figure from the Our Impact band: "3 of 5 / Top global retail leaders". */
function StatBlock({
  value,
  label,
  accent = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--tn-space-3)",
      paddingTop: "var(--tn-space-6)",
      borderTop: "1px solid var(--tn-border)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--tn-size-h2)",
      fontWeight: "var(--tn-weight-regular)",
      lineHeight: 1,
      letterSpacing: "var(--tn-tracking-heading)",
      color: accent ? "var(--tn-lime)" : "var(--tn-text)"
    }
  }, value), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--tn-size-body-sm)",
      lineHeight: "var(--tn-leading-snug)",
      color: "var(--tn-text-muted)"
    }
  }, label));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/StatBlock.jsx", error: String((e && e.message) || e) }); }

// components/core/DiagonalArrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** The only icon in the Tenarai system: a 45deg outbound arrow. Geometry from arrow-black.svg. */
function DiagonalArrow({
  size = 16,
  color = "currentColor",
  strokeWidth = 3.33161,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 32 32",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
    style: {
      display: "block",
      flex: "0 0 auto",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("path", {
    d: "M1.9873 29.5641L29.9996 1.56543",
    stroke: color,
    strokeWidth: strokeWidth
  }), /*#__PURE__*/React.createElement("path", {
    d: "M0 1.66602L29.9138 1.66602V31.5653",
    stroke: color,
    strokeWidth: strokeWidth
  }));
}
Object.assign(__ds_scope, { DiagonalArrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/DiagonalArrow.jsx", error: String((e && e.message) || e) }); }

// components/content/NewsItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Numbered expandable row from the Latest News list. */
function NewsItem({
  index = "01",
  title,
  open = false,
  children,
  onToggle,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderTop: "1px solid var(--tn-border)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("button", {
    onClick: onToggle,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: "100%",
      display: "flex",
      alignItems: "center",
      gap: "var(--tn-space-8)",
      padding: "var(--tn-space-8) 0",
      background: "transparent",
      border: 0,
      cursor: "pointer",
      textAlign: "left",
      color: open || hover ? "var(--tn-lime)" : "var(--tn-text)",
      transition: "color var(--tn-dur-base) var(--tn-ease-standard)",
      fontFamily: "var(--tn-font-sans)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--tn-size-body-sm)",
      letterSpacing: "var(--tn-tracking-label)",
      color: "var(--tn-text-faint)",
      minWidth: 32
    }
  }, index), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: "var(--tn-size-h4)",
      fontWeight: "var(--tn-weight-regular)",
      lineHeight: "var(--tn-leading-snug)",
      letterSpacing: "var(--tn-tracking-heading)"
    }
  }, title), /*#__PURE__*/React.createElement(__ds_scope.DiagonalArrow, {
    size: 16,
    color: "currentColor",
    style: {
      transform: open ? "rotate(90deg)" : "none",
      transition: "transform var(--tn-dur-base) var(--tn-ease-out)"
    }
  })), open && /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: "var(--tn-space-10)",
      maxWidth: 820,
      fontSize: "var(--tn-size-body-sm)",
      lineHeight: "var(--tn-leading-loose)",
      color: "var(--tn-text-muted)"
    }
  }, children));
}
Object.assign(__ds_scope, { NewsItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/NewsItem.jsx", error: String((e && e.message) || e) }); }

// components/core/ArrowLink.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** The site's standard inline action: "READ MORE", "LEARN MORE", "VIEW PROFILE", "REGISTER". */
function ArrowLink({
  children,
  href = "#",
  tone = "accent",
  size = 12,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const color = tone === "accent" ? "var(--tn-lime)" : tone === "inverse" ? "var(--tn-black)" : "var(--tn-text)";
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      color,
      fontFamily: "var(--tn-font-sans)",
      fontSize: size,
      fontWeight: "var(--tn-weight-medium)",
      letterSpacing: "var(--tn-tracking-label)",
      textTransform: "uppercase",
      textDecoration: "none",
      lineHeight: 1,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      backgroundImage: "linear-gradient(currentColor,currentColor)",
      backgroundRepeat: "no-repeat",
      backgroundSize: hover ? "100% 1px" : "0% 1px",
      backgroundPosition: "0 100%",
      transition: "background-size var(--tn-dur-base) var(--tn-ease-out)",
      paddingBottom: 3
    }
  }, children), /*#__PURE__*/React.createElement(__ds_scope.DiagonalArrow, {
    size: size + 2,
    color: "currentColor",
    style: {
      transform: hover ? "translate(var(--tn-arrow-travel), calc(-1 * var(--tn-arrow-travel)))" : "none",
      transition: "transform var(--tn-dur-base) var(--tn-ease-out)"
    }
  }));
}
Object.assign(__ds_scope, { ArrowLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/ArrowLink.jsx", error: String((e && e.message) || e) }); }

// components/content/EventCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Upcoming-event tile: name, date, venue, REGISTER. */
function EventCard({
  name,
  date,
  venue,
  href = "#",
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("article", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--tn-space-5)",
      padding: "var(--tn-space-10)",
      background: "var(--tn-ink-950)",
      border: "1px solid var(--tn-border)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--tn-size-h3)",
      fontWeight: "var(--tn-weight-regular)",
      letterSpacing: "var(--tn-tracking-heading)",
      color: "var(--tn-text)"
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--tn-space-1)",
      fontSize: "var(--tn-size-body-sm)",
      color: "var(--tn-text-muted)"
    }
  }, /*#__PURE__*/React.createElement("span", null, date), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--tn-text-faint)"
    }
  }, venue)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--tn-space-2)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.ArrowLink, {
    href: href
  }, "Register")));
}
Object.assign(__ds_scope, { EventCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/EventCard.jsx", error: String((e && e.message) || e) }); }

// components/content/JobCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Careers listing row: role, location, LEARN MORE. */
function JobCard({
  title,
  location,
  href = "#",
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("article", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--tn-space-4)",
      padding: "var(--tn-space-8)",
      background: hover ? "var(--tn-ink-950)" : "transparent",
      border: "1px solid var(--tn-border)",
      borderColor: hover ? "var(--tn-lime)" : "var(--tn-border)",
      transition: "background var(--tn-dur-base) var(--tn-ease-standard), border-color var(--tn-dur-base) var(--tn-ease-standard)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--tn-size-h4)",
      fontWeight: "var(--tn-weight-regular)",
      lineHeight: "var(--tn-leading-snug)",
      letterSpacing: "var(--tn-tracking-heading)",
      color: "var(--tn-text)"
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--tn-size-body-sm)",
      color: "var(--tn-text-faint)"
    }
  }, location), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--tn-space-2)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.ArrowLink, {
    href: href,
    onClick: onClick
  }, "Learn more")));
}
Object.assign(__ds_scope, { JobCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/JobCard.jsx", error: String((e && e.message) || e) }); }

// components/content/PersonCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Leadership tile: square portrait, name, role, VIEW PROFILE. */
function PersonCard({
  name,
  role,
  src,
  tone = "dark",
  href = "#",
  onClick,
  style,
  ...rest
}) {
  const light = tone === "light";
  return /*#__PURE__*/React.createElement("article", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--tn-space-5)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: "1 / 1",
      overflow: "hidden",
      background: light ? "var(--tn-bone-dim)" : "var(--tn-ink-900)"
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: typeof name === "string" ? name : "",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
      filter: "grayscale(1) contrast(1.05)"
    }
  }) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--tn-space-2)"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--tn-size-h4)",
      fontWeight: "var(--tn-weight-regular)",
      letterSpacing: "var(--tn-tracking-heading)",
      color: light ? "var(--tn-black)" : "var(--tn-text)"
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--tn-size-body-sm)",
      lineHeight: "var(--tn-leading-snug)",
      color: light ? "var(--tn-ink-600)" : "var(--tn-text-faint)"
    }
  }, role)), /*#__PURE__*/React.createElement(__ds_scope.ArrowLink, {
    href: href,
    onClick: onClick,
    tone: light ? "inverse" : "accent"
  }, "View profile"));
}
Object.assign(__ds_scope, { PersonCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/PersonCard.jsx", error: String((e && e.message) || e) }); }

// components/content/SolutionCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Numbered solution tile from the "Nimble by Design" grid (01-06). */
function SolutionCard({
  index = "01",
  title,
  blurb,
  href = "#",
  tone = "light",
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const light = tone === "light";
  return /*#__PURE__*/React.createElement("article", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--tn-space-6)",
      padding: "var(--tn-space-10)",
      minHeight: 320,
      background: light ? "var(--tn-white)" : "var(--tn-ink-950)",
      color: light ? "var(--tn-black)" : "var(--tn-bone)",
      border: light ? "1px solid rgba(0,0,0,.12)" : "1px solid var(--tn-ink-600)",
      borderRadius: "var(--tn-radius-0)",
      transition: "border-color var(--tn-dur-base) var(--tn-ease-standard), transform var(--tn-dur-base) var(--tn-ease-standard)",
      borderColor: hover ? "var(--tn-lime)" : undefined,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: "var(--tn-space-4)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--tn-size-numeral)",
      fontWeight: "var(--tn-weight-light)",
      lineHeight: 1,
      letterSpacing: "var(--tn-tracking-heading)",
      color: hover ? "var(--tn-lime)" : "inherit",
      transition: "color var(--tn-dur-base) var(--tn-ease-standard)"
    }
  }, index), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      height: 1,
      background: light ? "rgba(0,0,0,.14)" : "var(--tn-ink-600)"
    }
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: "var(--tn-size-h3)",
      fontWeight: "var(--tn-weight-regular)",
      lineHeight: "var(--tn-leading-snug)",
      letterSpacing: "var(--tn-tracking-heading)"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--tn-size-body-sm)",
      lineHeight: "var(--tn-leading-body)",
      color: light ? "var(--tn-ink-600)" : "var(--tn-text-muted)",
      flex: 1
    }
  }, blurb), /*#__PURE__*/React.createElement(__ds_scope.ArrowLink, {
    href: href,
    onClick: onClick,
    tone: light ? "inverse" : "accent"
  }, "Read more"));
}
Object.assign(__ds_scope, { SolutionCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SolutionCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: {
    padding: "10px 18px",
    fontSize: 11
  },
  md: {
    padding: "14px 26px",
    fontSize: 12
  },
  lg: {
    padding: "18px 34px",
    fontSize: 13
  }
};

/** Primary call to action ("GET STARTED"). Square, uppercase, tracked. */
function Button({
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  href,
  disabled = false,
  onClick,
  style,
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;
  const palettes = {
    primary: {
      background: "var(--tn-lime)",
      color: "var(--tn-black)",
      border: "1px solid var(--tn-lime)"
    },
    inverse: {
      background: "var(--tn-bone)",
      color: "var(--tn-black)",
      border: "1px solid var(--tn-bone)"
    },
    outline: {
      background: "transparent",
      color: "var(--tn-text)",
      border: "1px solid var(--tn-border-strong)"
    },
    ghost: {
      background: "transparent",
      color: "var(--tn-text)",
      border: "1px solid transparent"
    }
  };
  const [hover, setHover] = React.useState(false);
  const p = palettes[variant] || palettes.primary;
  const hoverStyle = !disabled && hover ? variant === "primary" ? {
    background: "var(--tn-black)",
    color: "var(--tn-lime)",
    borderColor: "var(--tn-lime)"
  } : variant === "inverse" ? {
    background: "transparent",
    color: "var(--tn-bone)"
  } : {
    background: "var(--tn-lime)",
    color: "var(--tn-black)",
    borderColor: "var(--tn-lime)"
  } : null;
  const Tag = href ? "a" : "button";
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    onClick: disabled ? undefined : onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    disabled: Tag === "button" ? disabled : undefined,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: s.padding,
      fontFamily: "var(--tn-font-sans)",
      fontSize: s.fontSize,
      fontWeight: "var(--tn-weight-medium)",
      letterSpacing: "var(--tn-tracking-label)",
      textTransform: "uppercase",
      lineHeight: 1,
      borderRadius: "var(--tn-radius-0)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.4 : 1,
      textDecoration: "none",
      transition: "background var(--tn-dur-base) var(--tn-ease-standard), color var(--tn-dur-base) var(--tn-ease-standard), border-color var(--tn-dur-base) var(--tn-ease-standard)",
      ...p,
      ...hoverStyle,
      ...style
    }
  }, rest), children, arrow && /*#__PURE__*/React.createElement(__ds_scope.DiagonalArrow, {
    size: 12,
    color: "currentColor",
    style: {
      transform: hover ? "translate(2px,-2px)" : "none",
      transition: "transform var(--tn-dur-base) var(--tn-ease-out)"
    }
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Small uppercase section label: "Who Is Tenarai?", "Our Partners", "Latest News". */
function Eyebrow({
  children,
  tone = "muted",
  style,
  ...rest
}) {
  const color = tone === "accent" ? "var(--tn-lime)" : tone === "strong" ? "var(--tn-text)" : "var(--tn-text-muted)";
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-block",
      fontFamily: "var(--tn-font-sans)",
      fontSize: "var(--tn-size-label)",
      fontWeight: "var(--tn-weight-medium)",
      letterSpacing: "var(--tn-tracking-label)",
      textTransform: "uppercase",
      lineHeight: 1.2,
      color,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const MARK = "M31.7097 19.8596H21.4459V0.251953H41.0535V10.5158H31.7097V19.8596ZM22.9542 18.3513H30.2015V9.00753H39.5453V1.76023H22.9542V18.3513ZM0 0.251953V10.0558H9.80383V19.8596H19.6077V0.251953H0Z";
const WORD = "M53.8881 3.19314H47.0537V0.336099H63.9434V3.19314H57.1091V19.9438H53.8881V3.19314ZM60.5828 12.801C60.5828 8.37524 63.4119 5.43402 67.6416 5.43402C71.7592 5.43402 74.5882 8.09505 74.5882 12.4088V13.4453H63.7481V13.6133C63.7481 16.0223 65.3727 17.6468 67.7537 17.6468C69.6303 17.6468 71.0028 16.7225 71.423 15.1539H74.4483C73.9442 17.9549 71.479 20.1119 67.9218 20.1119C63.4119 20.1119 60.5828 17.1987 60.5828 12.801ZM71.5072 11.2043C71.2551 9.07546 69.7984 7.87103 67.6697 7.87103C65.7649 7.87103 64.0843 9.10348 63.832 11.2043H71.5072ZM77.0537 5.60213H80.0229V7.47889C80.8911 6.38641 82.2918 5.43402 84.6167 5.43402C87.8099 5.43402 90.3869 7.17081 90.3869 11.9607V19.9438H87.3618V12.1847C87.3618 9.4676 86.1853 8.03914 83.9446 8.03914C81.3955 8.03914 80.1068 9.63571 80.1068 12.3808V19.9438H77.0537V5.60213ZM92.6839 15.9102C92.6839 12.9691 94.8128 11.3163 98.8184 11.3163H102.432V10.448C102.432 8.7954 101.283 7.87103 99.2946 7.87103C97.4459 7.87103 96.2975 8.68332 96.0733 9.97181H93.1043C93.4124 7.17081 95.8213 5.43402 99.4346 5.43402C103.244 5.43402 105.429 7.25474 105.429 10.6441V16.3864C105.429 17.1146 105.709 17.3107 106.353 17.3107H106.97V19.9438H105.373C103.496 19.9438 102.74 19.0754 102.74 17.7589V17.7029C101.844 19.1034 100.359 20.1119 98.0062 20.1119C94.8689 20.1119 92.6839 18.5712 92.6839 15.9102ZM102.432 14.0614V13.5572H98.6784C96.8015 13.5572 95.7652 14.2576 95.7652 15.686C95.7652 17.0027 96.7737 17.7589 98.4264 17.7589C100.947 17.7589 102.432 16.2743 102.432 14.0614ZM109.183 5.60213H112.152V7.75895C112.88 6.58254 114 5.60213 116.409 5.60213H117.11V8.43128H115.793C113.076 8.43128 112.236 10.5321 112.236 12.7449V19.9438H109.183V5.60213ZM118.188 15.9102C118.188 12.9691 120.317 11.3163 124.322 11.3163H127.936V10.448C127.936 8.7954 126.787 7.87103 124.798 7.87103C122.95 7.87103 121.801 8.68332 121.577 9.97181H118.608C118.916 7.17081 121.325 5.43402 124.938 5.43402C128.748 5.43402 130.933 7.25474 130.933 10.6441V16.3864C130.933 17.1146 131.213 17.3107 131.857 17.3107H132.474V19.9438H130.877C129 19.9438 128.244 19.0754 128.244 17.7589V17.7029C127.348 19.1034 125.863 20.1119 123.51 20.1119C120.373 20.1119 118.188 18.5712 118.188 15.9102ZM127.936 14.0614V13.5572H124.182C122.305 13.5572 121.269 14.2576 121.269 15.686C121.269 17.0027 122.278 17.7589 123.93 17.7589C126.451 17.7589 127.936 16.2743 127.936 14.0614ZM134.588 1.73666C134.588 0.728236 135.372 0 136.353 0C137.361 0 138.118 0.728236 138.118 1.73666C138.118 2.74496 137.361 3.50135 136.353 3.50135C135.372 3.50135 134.588 2.74496 134.588 1.73666ZM134.826 5.60213H137.879V19.9438H134.826V5.60213Z";

/** Official Tenarai lockup. Geometry copied verbatim from tenrai-logo.svg / symbol.svg. */
function Logo({
  variant = "lockup",
  height = 21,
  color = "currentColor",
  accent,
  style,
  ...rest
}) {
  const common = {
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    role: "img",
    "aria-label": "Tenarai",
    style: {
      display: "block",
      ...style
    }
  };
  if (variant === "symbol") {
    return /*#__PURE__*/React.createElement("svg", _extends({
      viewBox: "0 0 413 413",
      height: height,
      width: height
    }, common, rest), /*#__PURE__*/React.createElement("path", {
      d: "M0 0V206.225H206.225V412.45H412.45V0H0Z",
      fill: accent || "var(--tn-lime)"
    }));
  }
  if (variant === "mark") {
    return /*#__PURE__*/React.createElement("svg", _extends({
      viewBox: "0 0 42 21",
      height: height,
      width: height * 2
    }, common, rest), /*#__PURE__*/React.createElement("path", {
      d: MARK,
      fill: color
    }));
  }
  return /*#__PURE__*/React.createElement("svg", _extends({
    viewBox: "0 0 139 21",
    height: height,
    width: height * (139 / 21)
  }, common, rest), /*#__PURE__*/React.createElement("path", {
    d: MARK,
    fill: color
  }), /*#__PURE__*/React.createElement("path", {
    d: WORD,
    fill: color
  }));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Eyebrow + large regular-weight headline + optional lead paragraph. */
function SectionHeading({
  eyebrow,
  title,
  lead,
  level = 2,
  align = "left",
  maxWidth = 900,
  style,
  ...rest
}) {
  const Tag = "h" + level;
  const size = level === 1 ? "var(--tn-size-h1)" : level === 3 ? "var(--tn-size-h3)" : "var(--tn-size-h2)";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--tn-space-6)",
      alignItems: align === "center" ? "center" : "flex-start",
      textAlign: align,
      maxWidth,
      ...style
    }
  }, rest), eyebrow && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, eyebrow), title && /*#__PURE__*/React.createElement(Tag, {
    style: {
      margin: 0,
      fontFamily: "var(--tn-font-sans)",
      fontSize: size,
      fontWeight: "var(--tn-weight-regular)",
      lineHeight: "var(--tn-leading-heading)",
      letterSpacing: "var(--tn-tracking-heading)",
      color: "var(--tn-text)"
    }
  }, title), lead && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--tn-size-lead)",
      lineHeight: "var(--tn-leading-body)",
      color: "var(--tn-text-muted)",
      maxWidth: 720
    }
  }, lead));
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/layout/MediaFrame.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Full-bleed image or video panel with the brand scrim, symbol watermark and an action label. */
function MediaFrame({
  src,
  poster,
  video = false,
  height = 560,
  watermark = true,
  eyebrow,
  title,
  action,
  onAction,
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      overflow: "hidden",
      height,
      background: "var(--tn-midnight)",
      ...style
    }
  }, rest), video ? /*#__PURE__*/React.createElement("video", {
    src: src,
    poster: poster,
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "var(--tn-scrim)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      gap: "var(--tn-space-6)",
      padding: "var(--tn-space-16) var(--tn-gutter-lg)"
    }
  }, watermark && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "var(--tn-space-12)",
      left: "var(--tn-gutter-lg)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    variant: "symbol",
    height: 44,
    accent: "var(--tn-bone)"
  })), eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--tn-size-label)",
      letterSpacing: "var(--tn-tracking-label)",
      textTransform: "uppercase",
      color: "var(--tn-bone)",
      opacity: .8
    }
  }, eyebrow), title && /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      maxWidth: 960,
      fontSize: "var(--tn-size-display)",
      fontWeight: "var(--tn-weight-regular)",
      lineHeight: "var(--tn-leading-display)",
      letterSpacing: "var(--tn-tracking-display)",
      color: "var(--tn-bone)"
    }
  }, title), children, action && /*#__PURE__*/React.createElement(__ds_scope.ArrowLink, {
    onClick: onAction,
    tone: "accent"
  }, action)));
}
Object.assign(__ds_scope, { MediaFrame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/MediaFrame.jsx", error: String((e && e.message) || e) }); }

// components/layout/PartnerStrip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Continuously scrolling row of partner logotypes, knocked out to bone. */
function PartnerStrip({
  logos = [],
  speed = 38,
  invert = true,
  style,
  ...rest
}) {
  const row = [...logos, ...logos];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      overflow: "hidden",
      position: "relative",
      maskImage: "linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)",
      WebkitMaskImage: "linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("style", null, "@keyframes tn-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--tn-space-24)",
      width: "max-content",
      animation: `tn-marquee ${speed}s linear infinite`
    }
  }, row.map((l, i) => /*#__PURE__*/React.createElement("img", {
    key: i,
    src: l.src,
    alt: l.alt || "",
    style: {
      height: l.height || 28,
      width: "auto",
      display: "block",
      filter: invert ? "brightness(0) invert(1)" : "none",
      opacity: 0.85
    }
  }))));
}
Object.assign(__ds_scope, { PartnerStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/PartnerStrip.jsx", error: String((e && e.message) || e) }); }

// components/layout/RainField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CSS_RAIN = ["repeating-linear-gradient(90deg, var(--tn-rain-line) 0 1px, transparent 1px 37px)", "repeating-linear-gradient(90deg, var(--tn-rain-line-bright) 0 1px, transparent 1px 91px)"].join(",");

/** The signature black background: near-black field scored with thin vertical rain lines. */
function RainField({
  children,
  textureSrc,
  density = "normal",
  as: Tag = "section",
  style,
  ...rest
}) {
  const scale = density === "dense" ? "auto 180px" : density === "sparse" ? "auto 520px" : "auto 320px";
  const background = textureSrc ? {
    backgroundColor: "var(--tn-black)",
    backgroundImage: `url(${textureSrc})`,
    backgroundRepeat: "repeat",
    backgroundSize: scale
  } : {
    backgroundColor: "var(--tn-black)",
    backgroundImage: CSS_RAIN,
    backgroundSize: `100% ${density === "dense" ? 180 : 320}px`
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      position: "relative",
      color: "var(--tn-bone)",
      ...background,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { RainField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/RainField.jsx", error: String((e && e.message) || e) }); }

// components/layout/SiteFooter.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const LINKS = ["Careers", "Contact", "Privacy Policy", "Cookie Disclosure"];
const SOCIAL = ["LinkedIn", "Facebook", "X", "YouTube"];

/** Closing CTA band + oversized wordmark + legal row. */
function SiteFooter({
  cta = "The future is now.",
  ctaLabel = "Get started",
  onCta,
  wordmarkSrc,
  links = LINKS,
  social = SOCIAL,
  year = 2026,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("footer", _extends({
    style: {
      background: "var(--tn-black)",
      color: "var(--tn-bone)",
      padding: "var(--tn-section-y) var(--tn-gutter-lg) var(--tn-space-10)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--tn-space-24)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--tn-space-10)"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: "var(--tn-size-h1)",
      fontWeight: "var(--tn-weight-regular)",
      letterSpacing: "var(--tn-tracking-display)"
    }
  }, cta), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "lg",
    onClick: onCta
  }, ctaLabel)), wordmarkSrc && /*#__PURE__*/React.createElement("img", {
    src: wordmarkSrc,
    alt: "Tenarai",
    style: {
      width: "100%",
      display: "block",
      filter: "invert(1)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--tn-space-6)",
      paddingTop: "var(--tn-space-8)",
      borderTop: "1px solid var(--tn-ink-900)"
    }
  }, /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--tn-space-8)"
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontSize: "var(--tn-size-caption)",
      letterSpacing: "var(--tn-tracking-label)",
      textTransform: "uppercase",
      color: "var(--tn-text-muted)",
      textDecoration: "none"
    }
  }, l))), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--tn-space-6)"
    }
  }, social.map(s => /*#__PURE__*/React.createElement("a", {
    key: s,
    href: "#",
    style: {
      fontSize: "var(--tn-size-caption)",
      letterSpacing: "var(--tn-tracking-label)",
      textTransform: "uppercase",
      color: "var(--tn-text-faint)",
      textDecoration: "none"
    }
  }, s))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--tn-size-caption)",
      color: "var(--tn-text-faint)"
    }
  }, "\xA9 ", year, " Tenarai")));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/layout/SiteHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const DEFAULT_NAV = ["About Tenarai", "Partners", "Solutions", "News & Events", "Careers", "Leadership"];

/** Fixed site header: lockup left, uppercase nav centre-right, single lime CTA. */
function SiteHeader({
  nav = DEFAULT_NAV,
  active,
  onNavigate,
  cta = "Get started",
  onCta,
  sticky = true,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      position: sticky ? "sticky" : "static",
      top: 0,
      zIndex: 20,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--tn-space-10)",
      height: "var(--tn-header-height)",
      padding: "0 var(--tn-gutter-lg)",
      background: "rgba(0,0,0,.72)",
      backdropFilter: "blur(14px)",
      WebkitBackdropFilter: "blur(14px)",
      borderBottom: "1px solid var(--tn-ink-900)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate(nav[0]);
    },
    style: {
      display: "flex",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    height: 20,
    color: "var(--tn-bone)"
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--tn-space-8)"
    }
  }, nav.map(item => /*#__PURE__*/React.createElement("a", {
    key: item,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNavigate && onNavigate(item);
    },
    style: {
      fontSize: "var(--tn-size-label)",
      fontWeight: "var(--tn-weight-medium)",
      letterSpacing: "var(--tn-tracking-label)",
      textTransform: "uppercase",
      color: active === item ? "var(--tn-lime)" : "var(--tn-bone)",
      textDecoration: "none",
      whiteSpace: "nowrap",
      transition: "color var(--tn-dur-base) var(--tn-ease-standard)"
    }
  }, item))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    onClick: onCta
  }, cta));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/App.jsx
try { (() => {
(() => {
  const {
    SiteHeader,
    SiteFooter
  } = window.TenaraiDesignSystem_7a36e0;
  const D = window.TN_DATA;
  const ROUTES = {
    "About Tenarai": "home",
    "Partners": "home",
    "Solutions": "home",
    "News & Events": "home",
    "Careers": "careers",
    "Leadership": "leadership"
  };
  function App() {
    const [route, setRoute] = React.useState("home");
    const [active, setActive] = React.useState("About Tenarai");
    const go = item => {
      setActive(item);
      setRoute(ROUTES[item] || "home");
      window.scrollTo(0, 0);
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: "var(--tn-black)",
        minHeight: "100vh"
      }
    }, /*#__PURE__*/React.createElement(SiteHeader, {
      nav: D.nav,
      active: active,
      onNavigate: go,
      onCta: () => {
        setRoute("contact");
        setActive(null);
        window.scrollTo(0, 0);
      }
    }), route === "home" && /*#__PURE__*/React.createElement(window.HomeScreen, {
      go: go
    }), route === "careers" && /*#__PURE__*/React.createElement(window.CareersScreen, {
      go: go
    }), route === "leadership" && /*#__PURE__*/React.createElement(window.LeadershipScreen, null), route === "contact" && /*#__PURE__*/React.createElement(window.GetStartedScreen, null), /*#__PURE__*/React.createElement(SiteFooter, {
      wordmarkSrc: D.assets + "footer-tenarai-wordmark.png",
      onCta: () => {
        setRoute("contact");
        setActive(null);
        window.scrollTo(0, 0);
      }
    }));
  }
  ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CareersScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
(() => {
  const {
    RainField,
    SectionHeading,
    JobCard,
    Button,
    Eyebrow,
    ArrowLink
  } = window.TenaraiDesignSystem_7a36e0;
  const D = window.TN_DATA;
  function CareersScreen({
    go
  }) {
    const C = window.Container;
    const [page, setPage] = React.useState(0);
    const per = 6;
    const jobs = D.jobs.slice(page * per, page * per + per);
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(RainField, {
      textureSrc: D.assets + "textures/rain-black.png",
      density: "dense",
      style: {
        padding: "var(--tn-space-32) 0 var(--tn-space-24)"
      }
    }, /*#__PURE__*/React.createElement(C, {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "var(--tn-space-8)"
      }
    }, /*#__PURE__*/React.createElement(Eyebrow, {
      tone: "accent"
    }, "Join our team!"), /*#__PURE__*/React.createElement("h1", {
      style: {
        margin: 0,
        maxWidth: 900,
        fontSize: "var(--tn-size-h1)",
        fontWeight: "var(--tn-weight-regular)",
        lineHeight: "var(--tn-leading-display)",
        letterSpacing: "var(--tn-tracking-display)"
      }
    }, "Meaningful Work, ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--tn-lime)"
      }
    }, "Meaningful Life")), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        maxWidth: 720,
        fontSize: "var(--tn-size-lead)",
        lineHeight: "var(--tn-leading-body)",
        color: "var(--tn-text-muted)"
      }
    }, "At Tenarai, it's an exciting career path that develops your skills in ways that are just as unique as you. It's being at the forefront of innovative learning and high-value projects, enhancing millions of human experiences, all over the world."))), /*#__PURE__*/React.createElement(C, {
      style: {
        paddingTop: "var(--tn-section-y)",
        paddingBottom: "var(--tn-section-y)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--tn-space-12)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        flexWrap: "wrap",
        gap: "var(--tn-space-6)"
      }
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      eyebrow: "Open roles",
      title: "Current openings",
      level: 3
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--tn-size-caption)",
        letterSpacing: "var(--tn-tracking-label)",
        textTransform: "uppercase",
        color: "var(--tn-text-faint)"
      }
    }, D.jobs.length, " roles")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0,1fr))",
        gap: "var(--tn-grid-gap)"
      }
    }, jobs.map(j => /*#__PURE__*/React.createElement(JobCard, _extends({
      key: j.title
    }, j, {
      onClick: e => e.preventDefault()
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: "var(--tn-space-4)",
        paddingTop: "var(--tn-space-6)",
        borderTop: "1px solid var(--tn-border)"
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: page === 0 ? "primary" : "outline",
      onClick: () => setPage(0)
    }, "1"), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: page === 1 ? "primary" : "outline",
      onClick: () => setPage(1)
    }, "2"))));
  }
  Object.assign(window, {
    CareersScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CareersScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/GetStartedScreen.jsx
try { (() => {
(() => {
  const {
    SectionHeading,
    Button,
    Eyebrow
  } = window.TenaraiDesignSystem_7a36e0;
  const D = window.TN_DATA;
  const FIELDS = [{
    id: "first",
    label: "First name",
    w: 1
  }, {
    id: "last",
    label: "Last name",
    w: 1
  }, {
    id: "email",
    label: "Business email",
    w: 1
  }, {
    id: "company",
    label: "Company",
    w: 1
  }, {
    id: "message",
    label: "How can we help?",
    w: 2,
    area: true
  }];
  function Field({
    f,
    value,
    onChange
  }) {
    const [focus, setFocus] = React.useState(false);
    const base = {
      width: "100%",
      boxSizing: "border-box",
      background: "transparent",
      color: "var(--tn-text)",
      border: 0,
      borderBottom: "1px solid " + (focus ? "var(--tn-lime)" : "var(--tn-border)"),
      padding: "var(--tn-space-3) 0",
      fontFamily: "var(--tn-font-sans)",
      fontSize: "var(--tn-size-body)",
      outline: "none",
      transition: "border-color var(--tn-dur-base) var(--tn-ease-standard)"
    };
    return /*#__PURE__*/React.createElement("label", {
      style: {
        gridColumn: "span " + f.w,
        display: "flex",
        flexDirection: "column",
        gap: "var(--tn-space-3)"
      }
    }, /*#__PURE__*/React.createElement(Eyebrow, {
      tone: focus ? "accent" : "muted"
    }, f.label), f.area ? /*#__PURE__*/React.createElement("textarea", {
      rows: 4,
      value: value,
      onChange: e => onChange(e.target.value),
      onFocus: () => setFocus(true),
      onBlur: () => setFocus(false),
      style: {
        ...base,
        resize: "vertical"
      }
    }) : /*#__PURE__*/React.createElement("input", {
      value: value,
      onChange: e => onChange(e.target.value),
      onFocus: () => setFocus(true),
      onBlur: () => setFocus(false),
      style: base
    }));
  }
  function GetStartedScreen() {
    const C = window.Container;
    const [vals, setVals] = React.useState({});
    const [sent, setSent] = React.useState(false);
    return /*#__PURE__*/React.createElement(C, {
      style: {
        paddingTop: "var(--tn-space-32)",
        paddingBottom: "var(--tn-section-y)",
        display: "grid",
        gridTemplateColumns: "minmax(0,1fr) minmax(0,.85fr)",
        gap: "var(--tn-space-24)",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "var(--tn-space-12)"
      }
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      eyebrow: "Get started",
      title: "We'd love to hear from you!",
      level: 1,
      maxWidth: 560
    }), sent ? /*#__PURE__*/React.createElement("div", {
      style: {
        border: "1px solid var(--tn-lime)",
        padding: "var(--tn-space-10)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--tn-space-4)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--tn-size-h3)",
        fontWeight: "var(--tn-weight-regular)",
        letterSpacing: "var(--tn-tracking-heading)",
        color: "var(--tn-lime)"
      }
    }, "Thank you."), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        color: "var(--tn-text-muted)",
        fontSize: "var(--tn-size-body-sm)"
      }
    }, "A member of the Tenarai team will be in touch shortly."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Button, {
      variant: "outline",
      size: "sm",
      onClick: () => {
        setSent(false);
        setVals({});
      }
    }, "Send another"))) : /*#__PURE__*/React.createElement("form", {
      onSubmit: e => {
        e.preventDefault();
        setSent(true);
      },
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "var(--tn-space-10) var(--tn-space-8)"
      }
    }, FIELDS.map(f => /*#__PURE__*/React.createElement(Field, {
      key: f.id,
      f: f,
      value: vals[f.id] || "",
      onChange: v => setVals({
        ...vals,
        [f.id]: v
      })
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        gridColumn: "span 2"
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      arrow: true
    }, "Submit")))), /*#__PURE__*/React.createElement("img", {
      src: D.assets + "illustrations/blob-7.png",
      alt: "",
      style: {
        width: "100%",
        display: "block",
        mixBlendMode: "screen"
      }
    }));
  }
  Object.assign(window, {
    GetStartedScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/GetStartedScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
(() => {
  const {
    SiteHeader,
    SiteFooter,
    MediaFrame,
    RainField,
    PartnerStrip,
    SectionHeading,
    Eyebrow,
    ArrowLink,
    Button,
    Logo,
    SolutionCard,
    StatBlock,
    QuoteBlock,
    NewsItem,
    EventCard
  } = window.TenaraiDesignSystem_7a36e0;
  const D = window.TN_DATA;
  function Container({
    children,
    style
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: "var(--tn-container)",
        margin: "0 auto",
        padding: "0 var(--tn-gutter-lg)",
        ...style
      }
    }, children);
  }
  function Hero({
    onCta
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative",
        height: 640,
        overflow: "hidden",
        background: "var(--tn-midnight)"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: D.assets + "imagery/hero-still-17.png",
      alt: "",
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "center 30%"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        inset: 0,
        background: "var(--tn-scrim)"
      }
    }), /*#__PURE__*/React.createElement(Container, {
      style: {
        position: "relative",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: "var(--tn-space-8)"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: D.assets + "white-symbol.png",
      alt: "",
      style: {
        width: 54,
        display: "block"
      }
    }), /*#__PURE__*/React.createElement("h1", {
      style: {
        margin: 0,
        maxWidth: 900,
        fontSize: "var(--tn-size-display)",
        fontWeight: "var(--tn-weight-regular)",
        lineHeight: "var(--tn-leading-display)",
        letterSpacing: "var(--tn-tracking-display)",
        color: "var(--tn-bone)"
      }
    }, "Accelerating AI for the Enterprise"), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        maxWidth: 760,
        fontSize: "var(--tn-size-lead)",
        lineHeight: "var(--tn-leading-body)",
        color: "var(--tn-bone)",
        opacity: .88
      }
    }, "Tenarai, formerly Infogain, is a global enterprise AI acceleration company. We don't just deploy artificial intelligence\u2014we engineer the AI-driven enterprises of the future for Fortune 500 leaders across technology, retail/CPG, travel, insurance, healthcare, and telecom sectors."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: "var(--tn-space-8)",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement(ArrowLink, {
      onClick: onCta
    }, "Watch video"))));
  }
  function Intro() {
    return /*#__PURE__*/React.createElement(Container, {
      style: {
        paddingTop: "var(--tn-section-y)",
        paddingBottom: "var(--tn-section-y)",
        display: "grid",
        gridTemplateColumns: "minmax(0,1.35fr) minmax(0,1fr)",
        gap: "var(--tn-space-24)",
        alignItems: "start"
      }
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      eyebrow: "Who Is Tenarai?",
      title: "Headquartered in Silicon Valley, Tenarai serves as an AI catalyst for our enterprise clients.",
      lead: "We design and implement the modern architecture and AI solutions that help businesses turn industry disruption into market leadership and competitive advantage.",
      maxWidth: 820
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "var(--tn-space-8)",
        paddingTop: "var(--tn-space-10)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: "var(--tn-space-4)",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement(Logo, {
      variant: "symbol",
      height: 28
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--tn-size-h4)",
        letterSpacing: "var(--tn-tracking-heading)"
      }
    }, "(Human ingenuity)", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--tn-lime)"
      }
    }, "AI"))), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontSize: "var(--tn-size-body-sm)",
        lineHeight: "var(--tn-leading-loose)",
        color: "var(--tn-text-muted)"
      }
    }, "At Tenarai, we characterize a unique way of combining our human expertise with AI capabilities. Our approach integrates elite engineering talent, deep domain knowledge, and specific customer context to deliver more impactful outcomes for our clients."), /*#__PURE__*/React.createElement("div", {
      style: {
        paddingTop: "var(--tn-space-6)",
        borderTop: "1px solid var(--tn-border)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "var(--tn-size-h3)",
        fontWeight: "var(--tn-weight-regular)",
        letterSpacing: "var(--tn-tracking-heading)",
        marginBottom: "var(--tn-space-3)"
      }
    }, "Built-In Partnership"), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontSize: "var(--tn-size-body-sm)",
        lineHeight: "var(--tn-leading-loose)",
        color: "var(--tn-text-muted)"
      }
    }, "We work as part of your team to understand what matters most: your goals, your roadblocks, and your customers."))));
  }
  function Solutions({
    onOpen
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: "var(--tn-bone)",
        color: "var(--tn-black)",
        padding: "var(--tn-section-y) 0"
      },
      className: "tn-light"
    }, /*#__PURE__*/React.createElement(Container, {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "var(--tn-space-16)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: "var(--tn-space-10)",
        alignItems: "flex-end"
      }
    }, /*#__PURE__*/React.createElement("h2", {
      style: {
        margin: 0,
        maxWidth: 620,
        fontSize: "var(--tn-size-h2)",
        fontWeight: "var(--tn-weight-regular)",
        letterSpacing: "var(--tn-tracking-heading)",
        lineHeight: "var(--tn-leading-heading)"
      }
    }, "Tenarai Solutions:", /*#__PURE__*/React.createElement("br", null), "Nimble by Design"), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        maxWidth: 520,
        fontSize: "var(--tn-size-body-sm)",
        lineHeight: "var(--tn-leading-body)",
        color: "var(--tn-ink-600)"
      }
    }, "Our customer-first solutions enable enhanced customer experiences, increased revenue, optimized operations, and rapid speed to market\u2014with AI serving as a powerful engine for growth.")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0,1fr))",
        gap: "var(--tn-grid-gap)"
      }
    }, D.solutions.map(s => /*#__PURE__*/React.createElement(SolutionCard, _extends({
      key: s.index
    }, s, {
      onClick: e => {
        e.preventDefault();
        onOpen(s);
      }
    }))))));
  }
  function Impact() {
    return /*#__PURE__*/React.createElement(RainField, {
      textureSrc: D.assets + "textures/rain-black.png",
      style: {
        padding: "var(--tn-section-y) 0"
      }
    }, /*#__PURE__*/React.createElement(Container, {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "var(--tn-space-16)"
      }
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      eyebrow: "Our Impact",
      title: "Tenarai accelerates AI for the enterprise\u2014turning ambition into real business outcomes.",
      maxWidth: 860
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3, minmax(0,1fr))",
        gap: "var(--tn-space-12) var(--tn-grid-gap)"
      }
    }, D.stats.map((s, i) => /*#__PURE__*/React.createElement(StatBlock, _extends({
      key: s.value
    }, s, {
      accent: i === 4
    }))))));
  }
  function News({
    openIndex,
    setOpenIndex
  }) {
    return /*#__PURE__*/React.createElement(Container, {
      style: {
        paddingTop: "var(--tn-section-y)",
        paddingBottom: "var(--tn-section-y)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--tn-space-12)"
      }
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      eyebrow: "Latest News",
      title: "Tenarai is making waves across the world.",
      lead: "Learn more about it.",
      maxWidth: 760
    }), /*#__PURE__*/React.createElement("div", null, D.news.map(n => /*#__PURE__*/React.createElement(NewsItem, {
      key: n.index,
      index: n.index,
      title: n.title,
      open: openIndex === n.index,
      onToggle: () => setOpenIndex(openIndex === n.index ? null : n.index)
    }, n.body))));
  }
  function HomeScreen({
    go
  }) {
    const [openIndex, setOpenIndex] = React.useState("02");
    const [modal, setModal] = React.useState(null);
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Hero, {
      onCta: () => setModal({
        title: "Watch Introduction Video",
        blurb: "The brand film plays full-bleed behind the lockup."
      })
    }), /*#__PURE__*/React.createElement(Intro, null), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "var(--tn-space-16) 0",
        borderTop: "1px solid var(--tn-ink-900)",
        borderBottom: "1px solid var(--tn-ink-900)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--tn-space-10)"
      }
    }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(Eyebrow, null, "Our Partners")), /*#__PURE__*/React.createElement(PartnerStrip, {
      logos: D.partners
    })), /*#__PURE__*/React.createElement(Container, {
      style: {
        paddingTop: "var(--tn-section-y)",
        paddingBottom: "var(--tn-section-y)"
      }
    }, /*#__PURE__*/React.createElement(QuoteBlock, {
      quote: "In times of change, when everything moves so fast, it is great to have a Partner who is ready for the future.",
      name: "Cezary Zminkowski",
      title: "Sabre, VP Engineering"
    })), /*#__PURE__*/React.createElement(Solutions, {
      onOpen: s => setModal({
        title: s.title,
        blurb: s.blurb
      })
    }), /*#__PURE__*/React.createElement(Impact, null), /*#__PURE__*/React.createElement(Container, {
      style: {
        paddingTop: "var(--tn-section-y)",
        display: "grid",
        gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
        gap: "var(--tn-grid-gap)",
        alignItems: "start"
      }
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      eyebrow: "Upcoming Events",
      title: "Where to find us next.",
      maxWidth: 420,
      level: 3
    }), /*#__PURE__*/React.createElement(EventCard, {
      name: "IT Builders Live",
      date: "September 5, 2026",
      venue: "Antel Arena, Montevideo, Uruguay"
    })), /*#__PURE__*/React.createElement(News, {
      openIndex: openIndex,
      setOpenIndex: setOpenIndex
    }), modal && /*#__PURE__*/React.createElement("div", {
      onClick: () => setModal(null),
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 40,
        background: "rgba(0,0,0,.82)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--tn-space-10)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: e => e.stopPropagation(),
      style: {
        maxWidth: 720,
        width: "100%",
        background: "var(--tn-ink-950)",
        border: "1px solid var(--tn-border)",
        padding: "var(--tn-space-12)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--tn-space-6)"
      }
    }, /*#__PURE__*/React.createElement(Logo, {
      variant: "symbol",
      height: 26
    }), /*#__PURE__*/React.createElement("h3", {
      style: {
        margin: 0,
        fontSize: "var(--tn-size-h3)",
        fontWeight: "var(--tn-weight-regular)",
        letterSpacing: "var(--tn-tracking-heading)"
      }
    }, modal.title), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        color: "var(--tn-text-muted)",
        fontSize: "var(--tn-size-body-sm)",
        lineHeight: "var(--tn-leading-loose)"
      }
    }, modal.blurb), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Button, {
      variant: "outline",
      onClick: () => setModal(null)
    }, "Close")))));
  }
  Object.assign(window, {
    HomeScreen,
    Container
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/LeadershipScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
(() => {
  const {
    SectionHeading,
    PersonCard,
    Eyebrow,
    Button,
    Logo,
    ArrowLink
  } = window.TenaraiDesignSystem_7a36e0;
  const D = window.TN_DATA;
  function LeadershipScreen() {
    const C = window.Container;
    const [tab, setTab] = React.useState("Executive Leadership");
    const [person, setPerson] = React.useState(null);
    const people = tab === "Executive Leadership" ? D.leaders : D.leaders.slice(0, 3);
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(C, {
      style: {
        paddingTop: "var(--tn-space-32)",
        paddingBottom: "var(--tn-section-y)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--tn-space-16)"
      }
    }, /*#__PURE__*/React.createElement(SectionHeading, {
      eyebrow: "Leadership",
      title: "Meet the visionaries who lead",
      lead: "Our leaders are committed to building a future in which businesses nurture their employees and the communities where they do business, grow constantly, and make the world a better place.",
      level: 1,
      maxWidth: 980
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: "var(--tn-space-8)",
        borderBottom: "1px solid var(--tn-border)"
      }
    }, ["Executive Leadership", "Board of Directors"].map(t => /*#__PURE__*/React.createElement("button", {
      key: t,
      onClick: () => setTab(t),
      style: {
        background: "transparent",
        border: 0,
        borderBottom: "2px solid " + (tab === t ? "var(--tn-lime)" : "transparent"),
        padding: "0 0 var(--tn-space-4)",
        marginBottom: -1,
        cursor: "pointer",
        fontFamily: "var(--tn-font-sans)",
        fontSize: "var(--tn-size-label)",
        fontWeight: "var(--tn-weight-medium)",
        letterSpacing: "var(--tn-tracking-label)",
        textTransform: "uppercase",
        color: tab === t ? "var(--tn-lime)" : "var(--tn-text-muted)"
      }
    }, t))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(4, minmax(0,1fr))",
        gap: "var(--tn-space-12) var(--tn-grid-gap)"
      }
    }, people.map(p => /*#__PURE__*/React.createElement(PersonCard, _extends({
      key: p.name
    }, p, {
      onClick: e => {
        e.preventDefault();
        setPerson(p);
      }
    }))))), person && /*#__PURE__*/React.createElement("div", {
      onClick: () => setPerson(null),
      style: {
        position: "fixed",
        inset: 0,
        zIndex: 40,
        background: "rgba(0,0,0,.86)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--tn-space-10)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: e => e.stopPropagation(),
      style: {
        maxWidth: 860,
        width: "100%",
        background: "var(--tn-ink-950)",
        border: "1px solid var(--tn-border)",
        display: "grid",
        gridTemplateColumns: "260px 1fr"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: person.src,
      alt: "",
      style: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "grayscale(1)"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "var(--tn-space-12)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--tn-space-5)"
      }
    }, /*#__PURE__*/React.createElement(Logo, {
      variant: "symbol",
      height: 22
    }), /*#__PURE__*/React.createElement("h3", {
      style: {
        margin: 0,
        fontSize: "var(--tn-size-h3)",
        fontWeight: "var(--tn-weight-regular)",
        letterSpacing: "var(--tn-tracking-heading)"
      }
    }, person.name), /*#__PURE__*/React.createElement(Eyebrow, null, person.role), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontSize: "var(--tn-size-body-sm)",
        lineHeight: "var(--tn-leading-loose)",
        color: "var(--tn-text-muted)"
      }
    }, "A global technology executive with extensive experience leading transformation, growth, and innovation across digital services organizations."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Button, {
      variant: "outline",
      size: "sm",
      onClick: () => setPerson(null)
    }, "Close"))))));
  }
  Object.assign(window, {
    LeadershipScreen
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/LeadershipScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/data.js
try { (() => {
window.TN_DATA = {
  assets: "../../assets/",
  nav: ["About Tenarai", "Partners", "Solutions", "News & Events", "Careers", "Leadership"],
  partners: ["databricks", "microsoft", "aws", "adobe", "google", "salesforce", "firsthive"].map(n => ({
    src: "../../assets/partners/" + n + ".svg",
    alt: n
  })),
  solutions: [{
    index: "01",
    title: "AI Enabling e-Commerce Platforms",
    blurb: "AI-powered e-Commerce content supply chain that compresses time-to-market. More SKUs, more markets, less cost per asset."
  }, {
    index: "02",
    title: "AI Content Transformation for Marketers",
    blurb: "AI that closes the loop between content decisions and performance signals. Stop guessing which content drives pipeline."
  }, {
    index: "03",
    title: "Demand Forecasting with AI for Revenue Growth",
    blurb: "Agentic workflows across CX, revenue management, supply chain, and support functions, free human capital for decisions only humans should make."
  }, {
    index: "04",
    title: "Accelerate Engineering with Hybrid Agentic PODs",
    blurb: "From concept to deployed agent or app in weeks, not quarters. Purpose-built for enterprises that can't afford another 18-month build cycle."
  }, {
    index: "05",
    title: "Enabling Enterprise Agent Orchestration",
    blurb: "Use Tenarai-IGNIS to install your enterprise guardrail rules, security guidelines, and access controls, and build your enterprise data context vectors and graphDBs."
  }, {
    index: "06",
    title: "Unifying Enterprise Data for AI Applications",
    blurb: "Enterprise-grade data architecture and data infrastructure that makes your AI investments defensible—and auditable—from day one."
  }],
  stats: [{
    value: "3 of 5",
    label: "Top global retail leaders"
  }, {
    value: "5 of 6",
    label: "World's top technology and internet-related pioneers"
  }, {
    value: "2 of 5",
    label: "Largest global beverage companies"
  }, {
    value: "Top 50™",
    label: "Engineering Services by Everest Group®"
  }, {
    value: "5500+",
    label: "Global employees"
  }, {
    value: "Best Workplaces",
    label: "Awarded by Great Place to Work® 2024"
  }],
  news: [{
    index: "01",
    title: "Tenarai Names Gaurav Chadha as Chief Business Officer",
    body: "Tenarai expands its global leadership team, naming Gaurav Chadha Chief Business Officer."
  }, {
    index: "02",
    title: "Tenarai Press Release",
    body: "Los Gatos, Calif. — April 14, 2026 — Infogain today announced its relaunching as Tenarai, an enterprise AI acceleration company. Tenarai is already the trusted partner to global Fortune 500 leaders, and through a multiyear transformation the company is redefining how AI potential is translated into enterprise outcomes."
  }, {
    index: "03",
    title: "CEO Message",
    body: "Dinesh Venugopal on turning AI potential into tangible business outcomes."
  }, {
    index: "04",
    title: "The AI Reinvention Story: Dinesh Venugopal on Zinnov Podcast",
    body: "The courage to build right — an AI reinvention story."
  }, {
    index: "05",
    title: "Business Pivots and Relevancy in the Face of Disruptive Tech",
    body: "CEO interview with Authority Magazine on how businesses pivot and stay relevant."
  }],
  jobs: [{
    title: "Technology Lead in Los Gatos, CA",
    location: "Los Gatos, CA"
  }, {
    title: "Management Analyst",
    location: "Plano, Texas, US"
  }, {
    title: "Agentic Design Lead",
    location: "India"
  }, {
    title: "Forward Deployed Engineer (FDE)",
    location: "India"
  }, {
    title: "Jobs in Tenarai Europe",
    location: "Poland, Europe"
  }, {
    title: "Software Developer",
    location: "Dallas, Texas, US"
  }, {
    title: "Test Engineer",
    location: "Plano, Texas, US"
  }, {
    title: "Network Engineer (Senior)",
    location: "Los Gatos, CA"
  }],
  leaders: [{
    name: "Dinesh Venugopal",
    role: "Chief Executive Officer",
    src: "../../assets/people/dinesh-venugopal.png"
  }, {
    name: "Mohit Bhat",
    role: "President & Chief Engineering and AI Transformation Officer",
    src: "../../assets/people/mohit-bhat.png"
  }, {
    name: "Nishith Mathur",
    role: "Chief Strategy Officer",
    src: "../../assets/people/nishith-mathur.png"
  }, {
    name: "Kulesh Bansal",
    role: "Chief Financial Officer",
    src: "../../assets/people/kulesh-bansal.png"
  }, {
    name: "Soma Pandey",
    role: "Chief Human Resources Officer",
    src: "../../assets/people/soma-pandey.png"
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.js", error: String((e && e.message) || e) }); }

__ds_ns.EventCard = __ds_scope.EventCard;

__ds_ns.JobCard = __ds_scope.JobCard;

__ds_ns.NewsItem = __ds_scope.NewsItem;

__ds_ns.PersonCard = __ds_scope.PersonCard;

__ds_ns.QuoteBlock = __ds_scope.QuoteBlock;

__ds_ns.SolutionCard = __ds_scope.SolutionCard;

__ds_ns.StatBlock = __ds_scope.StatBlock;

__ds_ns.ArrowLink = __ds_scope.ArrowLink;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.DiagonalArrow = __ds_scope.DiagonalArrow;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.MediaFrame = __ds_scope.MediaFrame;

__ds_ns.PartnerStrip = __ds_scope.PartnerStrip;

__ds_ns.RainField = __ds_scope.RainField;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

})();
