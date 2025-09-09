export default function Header ()  {
  return (
      <header className="flex justify-between py-6 px-6 bg-indigo-50 text-black font-nuntio sticky ">
        <p className="text-[14px] font-semibold "> Joanna Egbuna</p>
        <div className=" flex text-[14px] flex-row gap-16 ">
          <a href="#about" className="cursor-pointer hover:scale-105 transition-transform duration-300">About</a>
          <a href="#projects" className="hover:scale-105 transition-transform duration-300 cursor-pointer">Project</a>
          <a href="#contact" className="hover:scale-105 transition-transform duration-300 cursor-pointer">Contact</a>
        </div>
      </header>
  )
}
