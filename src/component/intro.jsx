export default function Intro() {
  return (
    <section className="flex flex-col items-center justify-center text-center pt-25 pb-15 px-6 bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
      <h1 className="text-4xl font-playfair font-bold pb-4">
        Hello my name is Amarachi Joanna Egbuna
      </h1>
      <p className="text-lg max-w-xl pb-10 font-nuntio">
        Computer Science Student | Web Developer | Content Writer
      </p>
      <div className="flex gap-4 font-roboto">
        <a href="#projects" className="border-black border-1 py-2 px-6 rounded-3xl cursor-pointer hover:scale-105 transition-transform duration-300">Projects</a>
        <a className="border-black border-1 py-2 px-6 rounded-3xl cursor-pointer hover:scale-105 transition-transform duration-300">Resume</a>
      </div>
    </section>
  );
}
