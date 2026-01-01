import FunctionalPieChart from "./FunctionalPieChart";
import MapFunctionalAnalysis from "./MapFunctionalAnalysis";
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Layers,PenIcon } from "lucide-react";
import Accordion from "./Accordion";

export default function FunctionalAnalysis() {
  return (
    <motion.div
      className="grid grid-cols-1 lg:grid-cols-5 mt-3  lg:mb-5 gap-3"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      {/* ستون 1: متن و نمودار */}
      <div className="lg:col-span-2  grid-cols-2  border bg-white/40 backdrop-blur-md  rounded-2xl shadow-sm p-5   text-xl w-full">
        <h3 className="text-3xl sm:text-2xl   w-full flex flex-row-reverse aling-centeritems-center text-right justify-end gap-2  font-modam font-extrabold   text-[var(--text)] mb-4 leading-snug ">
          عملکرد شهری محله شهید بهشتی شمالی
          <span>
            <Layers size={28} />
          </span>
        </h3>
        <p className="md:leading-loose  whitespace-pre-line lg:leading-loose font-modam  text-justify text-base mb-4  ">
          محله‌ای با <strong className="text-blue-800">موقعیت مرکزی و فعالیت تجاری گسترده</strong> که هسته اقتصادی شهر را
          شکل داده است. نوسازی‌ها عمدتاً در خیابان‌های اصلی متمرکز شده‌اند و
          نزدیکی به سایر محلات مرکزی، <strong className="text-green-800">دسترسی ساکنان به خدمات شهری را تسهیل
          می‌کند.</strong>
        </p>
       
        <Accordion
            title={
              <span
                className="text-base flex gap-2 font-bold bg-text-right"
                style={{ fontFamily: "Modam" }}
              >
                <PenIcon  size={18}/>
                {" "}
              نکات تحلیلی:
              </span>
            }
            content={
              <ul >
                <li>
                 <strong className="text-red-800"> •تجاری‌ترین محله شهر:<br/></strong> بیشترین سهم واحدهای تجاری در سطح شهر را دارد و همواره پرتردد و سرزنده است. 
                </li>
                <li>
                <strong className="text-green-800">  • سکونت ضعیف: <br/></strong>سهم واحدهای مسکونی بسیار پایین است و الگوی سکونتی پایداری در این محله شکل نگرفته است.

                </li>
                <li>
              <strong className="text-purple-800">    • عدم وجود فضای سبز: <br/></strong>هیچ پارک یا فضای سبز عمومی در محله وجود ندارد، اما معابر اصلی با سبزینگی، فضایی نسبتاً مطبوع دارند.

                </li>
                <li>
            <strong className="text-orange-800">      • هویت دوگانه:<br/></strong> بافت نوساز در امتداد معابر اصلی در کنار بافت تاریخی «سبزه‌میدان»، چهره‌ای ترکیبی از مدرنیته و قدیمی‌گرایی به محله بخشیده است.

                </li>
                <li>
                 <strong className="text-yellow-800"> •موقعیت مرکزی:<br/></strong> به‌عنوان بخشی از هستهٔ تجاری شهر و با نزدیکی به میدان شهید، دسترسی آسانی به خدمات محلات اطراف دارد.

                </li>
               </ul>
            }
            defaultOpen={false}
          />
      </div>
      <div className=" lg:col-span-3 grid-cols-1  border bg-white/40 backdrop-blur-md  rounded-2xl shadow-sm pl-5 pr-5 pt-5   text-xl w-full">
        <FunctionalPieChart />
      </div>

      {/* ستون 2 و 3: نقشه */}
      <motion.div
        className="grid-cols-1 mb-3 lg:col-span-5 lg:mb-0  shadow-md rounded-xl"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <MapFunctionalAnalysis />
      </motion.div>
    </motion.div>
  );
}
