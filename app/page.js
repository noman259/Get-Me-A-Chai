import Image from "next/image";

export default function Home() {
  return (
    <>
    <div className="text-white h-[44vh] flex gap-4 flex-col justify-center items-center">
      <div className="font-bold text-3xl flex items-center justify-center">Buy Me a Chai <span><img className="invertImg" width={80} src="tea.gif" alt="" /></span></div>
      <p>A crowdfunding platforms for creators. Get funded by your fans & followers. Start now!</p>
      <div>
        <button type="button" className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Start Here</button>
        <button type="button" className="text-white bg-linear-to-br from-purple-600 to-blue-500 hover:bg-linear-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Read More</button>
      </div>
    </div>

    <div className="bg-white h-1 opacity-10"></div>

    <div className="text-white container mx-auto pb-30 pt-14">
      <h2 className="text-center font-bold text-2xl mb-14">Your Fans can buy you a Chai</h2>
      <div className="flex justify-around">
        <div className="item flex flex-col justify-center items-center gap-3">
          <img className="bg-slate-400 rounded-full p-2" width={80} src="/man.gif" alt="" />
          <p className="font-bold">Fans want to help</p>
          <p>Your fans are available to support you</p>
        </div>
        <div className="item flex flex-col justify-center items-center gap-3">
          <img className="bg-slate-400 rounded-full p-2" width={80} src="/coin.gif" alt="" />
          <p className="font-bold">Fans want to contribute</p>
          <p>Your fans are willing to contribute financially</p>
        </div>
        <div className="item flex flex-col justify-center items-center gap-3">
          <img className="bg-slate-400 rounded-full p-2" width={80} src="/group.gif" alt="" />
          <p className="font-bold">Fans want to collaborate</p>
          <p>Your fans are ready to collaborate with you</p>
        </div>
      </div>
    </div>

    <div className="bg-white h-1 opacity-10"></div>

    <div className="text-white container mx-auto pb-30 pt-14 flex flex-col justify-center items-center">
      <h2 className="text-center font-bold text-2xl mb-14">Learn more about us</h2>
      <iframe width={560} height={315} src="https://www.youtube.com/embed/SR__amDl1c8?si=La5ni0h7KVcVOyK4" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
    </div>
    </>
  );
}
