import Divider from "@/components/common/Divider";
import LinkExternal from "@/components/common/LinkExternal";
import SubTitle from "@/components/common/SubTitle";
import Title from "@/components/common/Title";
import Image from "next/image";
import Link from "next/link";
import {
  activities,
  careers,
  educations,
  projects,
  skills,
  type IHistoryItem,
} from "./resume.const";

export const metadata = {
  title: "About",
  description: "이도원, 프론트엔드 개발자",
};

const HistoryList = ({ items }: { items: IHistoryItem[] }) => {
  return (
    <ul className="space-y-[0.5rem] text-base leading-relaxed">
      {items.map(({ period, content }) => (
        <li key={content} className="flex flex-wrap gap-x-[0.7rem]">
          <span className="shrink-0 text-gray-4">{period}</span>
          <span>{content}</span>
        </li>
      ))}
    </ul>
  );
};

const Page = () => {
  return (
    <section className="mx-[1rem] mb-[10rem] mt-[2rem] pc:mx-auto pc:mt-[3rem] pc:w-[50rem]">
      <Title>이도원</Title>

      <p className="text-base font-semibold leading-relaxed">
        Frontend Developer · Seoul
      </p>

      <Divider className="my-[3rem]" />

      <SubTitle>Careers</SubTitle>
      <ul className="space-y-[1.2rem]">
        {careers.map((career) => (
          <li key={career.company} className="flex gap-x-[0.7rem]">
            <Image
              src={career.companyLogo}
              alt={`${career.company} 로고`}
              width={28}
              height={28}
              className="mt-[0.2rem] h-[1.75rem] w-[1.75rem] shrink-0 rounded-[0.5rem]"
            />
            <div>
              <div className="flex flex-wrap items-baseline gap-x-[0.5rem]">
                <h3 className="text-lg font-semibold">
                  <LinkExternal href={career.companyLink}>
                    {career.company}
                  </LinkExternal>
                </h3>
                <span className="text-base text-gray-4">{career.role}</span>
                <span className="text-sm text-gray-4">{career.period}</span>
              </div>
              <p className="text-base leading-relaxed">{career.summary}</p>
            </div>
          </li>
        ))}
      </ul>

      <Divider className="my-[3rem]" />

      <SubTitle>Projects</SubTitle>
      <ul className="space-y-[1.2rem]">
        {projects.map((project) => (
          <li key={project.title}>
            <div className="flex flex-wrap items-baseline gap-x-[0.5rem]">
              <h3 className="text-lg font-semibold">
                {project.titleLink ? (
                  <LinkExternal href={project.titleLink}>
                    {project.title}
                  </LinkExternal>
                ) : (
                  project.title
                )}
              </h3>
              <span className="text-sm text-gray-4">{project.period}</span>
            </div>
            <p className="text-base leading-relaxed">{project.description}</p>
          </li>
        ))}
      </ul>

      <Divider className="my-[3rem]" />

      <SubTitle>Skills</SubTitle>
      <ul className="space-y-[0.3rem] text-base leading-relaxed">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <Divider className="my-[3rem]" />

      <SubTitle>Activities</SubTitle>
      <HistoryList items={activities} />

      <Divider className="my-[3rem]" />

      <SubTitle>Education</SubTitle>
      <HistoryList items={educations} />

      <Divider className="my-[3rem]" />

      <Link
        href="/blog-history"
        className="text-base underline-offset-4 hover:underline"
      >
        2020년부터 이어 온 블로그 이야기, Blog History →
      </Link>
    </section>
  );
};

export default Page;
