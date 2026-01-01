import React from "react";
import { TrendingUp } from "lucide-react";
import Details from "../components/config/details.json";

export default function Priorities() {
  return (
    // main component
    <div className="flex flex-col overflow-hidden w-full items-center justify-center pt-3 my-3 border bg-white/50 backdrop-blur-md shadow-md p-4 py-5 rounded-2xl">
      <h3 className="text-3xl sm:text-2xl   w-full flex flex-row-reverse aling-centeritems-center text-right justify-end gap-2 mt-2 font-modam font-extrabold   text-[var(--text)] mb-4 leading-snug ">
        اولویت های سرمایه گذاری محله {Details.alley.name}
        <TrendingUp size={28} />
      </h3>
      {/* itmes container */}
      <div className="w-full p-4  flex flex-col lg:flex-row gap-[10px] justify-evenly xl:justify-center items-center">
        {/* Box 1 */}
        <div className="rounded-xl shadow p-4 flex flex-col items-center justify-between w-full max-w-xs h-[190px] bg-gradient-to-t  from-cyan-100 via-cyan-200 to-white">
          <h2 className="text-lg font-bold mb-2 text-gray-800">
            {Details.priorities[0].title}:
          </h2>
          <p className="text-gray-600 text-center md:mt-5 text-base">
  <strong>        بیش از 80% بافت فرسوده</strong> فرصت مناسبی برای مشارکت در نوسازی با ساکنین محلی فراهم کرده است.
          </p>
        </div>
        {/* Box 2 */}
        <div
          className="rounded-xl shadow p-4 flex flex-col  items-center justify-between w-full max-w-xs h-[190px] bg-gradient-to-t from-blue-800 via-blue-700 to-blue-900"
        >
          <h2 className="text-lg font-bold mb-2 text-white">
            {" "}
            {Details.priorities[1].title}:
          </h2>
          <p className="text-white text-center md:mt-5 text-base">
          {Details.priorities[1].context}
          </p>
        </div>
        {/* Box 3 */}
        <div className="rounded-xl shadow p-4 flex flex-col items-center justify-between w-full max-w-xs h-[190px] bg-gradient-to-t from-blue-200 via-blue-100 to-blue-300">
          <h2 className="text-lg font-bold mb-2 text-gray-900">
            {Details.priorities[2].title}:{" "}
          </h2>
          <p className="text-gray-800 text-center md:mt-5 text-base">
          <strong>67 قطعه بایر</strong> فرصت خوبی  برای خرید زمین و <strong>شروع پروژه های کوچک یا متوسط</strong> هستند.
          </p>
        </div>
        {/* Box 4 */}
        <div
          className="rounded-xl shadow p-4 flex flex-col items-center justify-between w-full max-w-xs h-[190px] bg-gradient-to-t from-sky-300 via-sky-400 to-sky-200"
        >
          <h2 className="text-lg font-bold mb-2 text-gray-900">
            {Details.priorities[3].title}:{" "}
          </h2>
          <p className="text-gray-800 text-center md:mt-5 text-base">
          ریسک سرمایه گذاری در این محله <strong>ضعف در نما و نبود حمایت شهرداری</strong> از مهم ترین چالش های سرمایه گذاری در این محله اند. </p>
        </div>
      </div>
    </div>
  );
}
