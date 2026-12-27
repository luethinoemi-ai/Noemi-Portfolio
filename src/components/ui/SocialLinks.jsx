import { useState } from "react";
import { FaGithub, FaInstagram, FaTiktok, FaDiscord, FaEnvelope } from "react-icons/fa";
import { socials } from "../../data/links";
import { useLang } from "../../i18n/context";

const icons = { github: FaGithub, mail: FaEnvelope, instagram: FaInstagram, tiktok: FaTiktok, discord: FaDiscord };

export default function SocialLinks({ labels = false }) {
  const { loc, t } = useLang();
  const [copied, setCopied] = useState(false);

  const copy = async (value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      window.prompt("Discord", value);
    }
  };

  return (
    <ul className="socials">
      {socials.map(({ name: raw, href, icon, username }) => {
        const name = loc(raw);
        const Icon = icons[icon];
        const content = (
          <>
            <Icon aria-hidden="true" />
            {labels && <span>{username ? `${name}: ${username}` : name}</span>}
          </>
        );
        return (
          <li key={icon}>
            {username ? (
              <button type="button" onClick={() => copy(username)} aria-label={`${name}: ${username}`} title={username}>
                {content}
                <span role="status">{copied ? t.contact.copied : ""}</span>
              </button>
            ) : (
              <a href={href} aria-label={name} title={name} {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}>
                {content}
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
