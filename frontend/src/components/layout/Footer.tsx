import { Link } from "react-router-dom";
import FashionCycleLogo from "../shared/FashionCycleLogo";
import { useStore } from "../../contexts/StoreContext";


export default function Footer() {
  const { showToast } = useStore();

  const handleSocialClick = (platform: string) => {
    showToast(`Follow @FashionCycle on ${platform} 💚`);
  };

  return (
    <footer
      className="footer-pad"
      style={{
        background: "#060605",
        borderTop: "1px solid var(--border)",
        padding: "5rem 4rem 3rem",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Links Grid */}
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "3rem",
            marginBottom: "4rem",
          }}
        >
          <div>
            <Link
              to="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                marginBottom: "1rem",
                textDecoration: "none",
              }}
            >
              <FashionCycleLogo size={14} />
            </Link>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.875rem",
                color: "var(--muted)",
                lineHeight: 1.7,
                maxWidth: "280px",
              }}
            >
              The circular fashion platform connecting sellers, buyers, and the
              planet. Extending the lifetime of quality garments.
            </p>
          </div>

          {[
            {
              heading: "Marketplace",
              links: [
                { label: "Browse All Pieces", href: "/shop" },
                { label: "Outerwear", href: "/shop" },
                { label: "Dresses & Sets", href: "/shop" },
                { label: "Vintage Denim", href: "/shop" },
              ],
            },
            {
              heading: "Community & Impact",
              links: [
                { label: "My Impact Report", href: "/impact" },
                { label: "How It Works", href: "/#how-it-works" },
                { label: "Community Voices", href: "/#community" },
                { label: "My Listings", href: "/listings" },
              ],
            },
            {
              heading: "Account & Support",
              links: [
                { label: "Orders & Tracking", href: "/orders" },
                { label: "Eco Leaderboard", href: "/leaderboard" },
                { label: "My Profile", href: "/profile" },
                { label: "Sign In / Register", href: "/login" },
              ],
            },
          ].map((col) => (
            <div key={col.heading}>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: "var(--fg)",
                  letterSpacing: "0.08em",
                  marginBottom: "1rem",
                }}
              >
                {col.heading}
              </div>
              {col.links.map((link) => (
                <div key={link.label} style={{ marginBottom: "0.6rem" }}>
                  <Link
                    to={link.href}
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.875rem",
                      color: "var(--muted)",
                      textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--fg)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--muted)")
                    }
                  >
                    {link.label}
                  </Link>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "2rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              color: "var(--muted)",
              letterSpacing: "0.04em",
            }}
          >
            © 2026 FashionCycle. Made with ♻ for circular wardrobes.
          </div>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["Instagram", "TikTok", "Twitter", "Pinterest"].map((s) => (
              <button
                key={s}
                onClick={() => handleSocialClick(s)}
                style={{
                  background: "none",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: "var(--muted)",
                  letterSpacing: "0.04em",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--accent)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--muted)")
                }
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
