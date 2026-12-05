import { notFound } from "next/navigation";
import { ButtonLink, InnerHeading, TextLink } from "@/components/layout/ui";
import { pageMetadata } from "@/components/seo/metadata";
import { contactLinks, productPaths } from "@/config/site";
import { industries } from "@/content/company";
import { products } from "@/content/products";

type Props = { params: Promise<{ industry: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  industries.map((item) => ({ industry: item.slug }));

async function getIndustry(params: Props["params"]) {
  const { industry } = await params;
  const item = industries.find(({ slug }) => slug === industry);
  if (!item) notFound();
  return item;
}

export async function generateMetadata({ params }: Props) {
  const industry = await getIndustry(params);
  return pageMetadata(
    industry.title,
    industry.intro,
    `/cozumler/${industry.slug}`,
  );
}

export default async function IndustryPage({ params }: Props) {
  const item = await getIndustry(params);
  const product = products[item.product];
  const ids =
    item.slug === "isletmeler" ? ["yurtlar", "ofisler", "subeler"] : [];
  return (
    <>
      <InnerHeading
        title={item.title}
        intro={item.intro}
        trail={[
          ["Çözümler", "/cozumler"],
          [item.title, `/cozumler/${item.slug}`],
        ]}
      />
      <section className="wrap section product-detail">
        <div className="industry-details">
          {item.details.map(([title, detail], i) => (
            <div key={title} id={ids[i]}>
              <h2>{title}</h2>
              <p>{detail}</p>
            </div>
          ))}
        </div>
        <section className="about-row industry-readiness">
          <h2>{item.readiness.title}</h2>
          <div>
            <p>{item.readiness.intro}</p>
            <ul className="copy-checklist">
              {item.readiness.checks.map((check) => (
                <li key={check}>{check}</li>
              ))}
            </ul>
            <TextLink href={"/blog/" + item.readiness.guide[0]}>
              {item.readiness.guide[1]}
            </TextLink>
          </div>
        </section>
        <div className="industry-related">
          <ButtonLink href={contactLinks[item.product]}>
            {product.cta}
          </ButtonLink>
          <TextLink href={productPaths[item.product]}>{product.name}</TextLink>
          {item.slug === "isletmeler" && (
            <TextLink href={productPaths.pos}>Dixora POS</TextLink>
          )}
        </div>
      </section>
    </>
  );
}
