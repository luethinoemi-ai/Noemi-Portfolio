import { skills } from "../../data/skills";
import Tags from "../ui/Tags";
import { useLang } from "../../i18n/context";

export default function Skills() {
  const { t } = useLang();
  return (
    <section className="section">
      <h2>{t.skills.title}</h2>
      <Tags items={skills} />
    </section>
  );
}
