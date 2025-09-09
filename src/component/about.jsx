import Image from "next/image";

export default function About() {
  return (
    <section className="pt-20 m-9 w-[950px] h-[300px] place-content-center place-self-center flex gap-20 mb-20">
      <div className="flex flex-col ">
        <h2 className="font-playfair font-bold pb-10 text-3xl">About Me</h2>
          <p className="font-nunito leading-loose w-[550px]">
          I am a frontend web developer with a passion for creating interactive
          and responsive web applications. I have experience working with
          JavaScript, React, NextJs, PostgreSQL, HTML, CSS, and Git. I am a
          quick learner and I am always looking to expand my knowledge and skill
          set. I am a team player and I am excited to work with others to create
          amazing applications.
        </p>
      </div>
      
      <div className="">
      

        <Image
          src={"/character.png"}
          alt={"human character emoji"}
          width={1200}
          height={1200}
          className={` max-w-full h-[300px] `}
        />
      </div>
    </section>
  );
}
