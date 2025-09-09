import Image from "next/image";

export default function Contact() {
  return (
    <>
      <section className=" bg-gradient-to-r from-gray-800 to-purple-950 text-white py-15 text-center mt-16 font-roboto flex justify-around gap-5  w-full place-content-center place-self-center">
        <div className="">
          <p className="font-playfair font-bold pb-10 text-3xl">Contact me</p>
          <p className="w-[400px]">
            I'm currently looking for new opportunities, my inbox is always
            open. Whether you have a question or just want to say hi, I'll try
            my best to get back to you!
          </p>

          <div className="flex gap-5 mt-10 place-self-center">
            <a
              href="https://x.com/joan_nnaa"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                width={120}
                height={120}
                src={"/twitter.png"}
                alt="Twitter"
                className="max-w-[38px] h-[38px] hover:scale-105 transition-transform duration-300"
              />
            </a>
            <a
              href="https://www.linkedin.com/in/egbunajoannaamarachi/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                width={120}
                height={120}
                src={"/linkedin.png"}
                alt="LinkedIn"
                className="max-w-[38px] h-[38px] hover:scale-105 transition-transform duration-300"
              />
            </a>
            <a
              href="https://github.com/JoannaAmy"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                width={120}
                height={120}
                src={"/github.png"}
                alt="GitHub"
                className="max-w-[38px] h-[38px] hover:scale-105 transition-transform duration-300"
              />
            </a>
          </div>
        </div>

        <div className="flex flex-col w-2xl">
          <label htmlFor="email" className="place-self-start pl-2 mb-1">Your Email</label>
          <input
            className="border-white border-2 rounded-[10px] py-2 px-3 mb-4"
            name="email"
            type="email"
            required
            placeholder="example@gmail.com"
          ></input>

          <label htmlFor="message" className="place-self-start pl-2 mb-1">Message</label>
          <textarea
            className="border-white border-2 rounded-[10px] py-2 px-3 mb-4"
            rows={4}
             required
            placeholder="Let's talk about..."
          ></textarea>
          <a className="mt-5 py-2 px-6 rounded-[10px] bg-white text-black cursor-pointer hover:scale-105 transition-transform duration-300">
            Send Message
          </a>
        </div>
      </section>
    </>
  );
}
