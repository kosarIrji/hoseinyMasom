import MapAnalysis from "./MapAnalysis";

import FloorChartSelector from "./FloorChartSelector";
import GhedmatChartSelector from "./GhedmatChartSelector";
/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Button } from "./Button";
import { useState } from "react";
import { FaCity, FaLightbulb } from "react-icons/fa";
import { Landmark } from "lucide-react";
import Accordion from "../components/Accordion";
import { FaChartBar } from "react-icons/fa";

function PhysicalAnalysis() {
  const [selectedComponent, setSelectedComponent] = useState("ghemat");
  const [chartType, setChartType] = useState("bar");
  return (
    <section className="w-full  ">
      <motion.div
        className=" "
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="col-span-1 lg:grid grid-cols-5 lg:gap-4 md:col-span-1 h-full ">
          <div className="border col-span-2 bg-white/50 backdrop-blur-md rounded-2xl shadow-lg pb-6 sm:px-4 md:px-4 p-5 mt-3 ">
            <h3 className="text-3xl  w-full flex flex-row-reverse items-center text-right justify-end gap-2 font-modam font-extrabold text-[var(--text)] mb-4 leading-snug">
              چشم انداز کالبدی، محله‌ای تاریخی با بافت فرسوده غالب{" "}
              <span className="">
                {" "}
                <FaCity size={28} />
              </span>
            </h3>
            <div className=" md:leading-loose  whitespace-pre-line lg:leading-loose   text-justify text-base ">
              <p className="font-modam text-base md:leading-loose lg:leading-loos text-gray-800 ">
                شهید بهشتی شمالی از قدیمی‌ترین محلات بجنورد است که
                <strong className="text-red-800">
                  {" "}
                  بخش عمده‌ای از املاک آن فرسوده
                </strong>{" "}
                یا نیمه‌فرسوده‌اند. ساختمان‌های موجود اغلب یک تا دوطبقه ویلایی
                بوده و بیشتر در نیمهٔ شمالی محله پراکنده‌اند.
              </p>
            </div>
           

            <Accordion
              title={
                <span className="font-bold flex gap-2  text-base text-[var(--sidebar)]">
                  <FaChartBar size={22} className="text-[var(--sidebar)]" />
                  واقعیت‌های آماری :
                </span>
              }
              content={
                <ul>
                  <li>
                    <strong className="text-red-800">
                      • میانگین قدمت املاک: ۲۸ سال
                    </strong>{" "}
                    <br /> فرسودگی گسترده و نیاز فوری به نوسازی <br />{" "}
                  </li>
                  <li>
                    <strong className="text-orange-800">
                      • میانگین تعداد طبقات: ۱.۵ طبقه
                    </strong>{" "}
                    <br />
                    میانگین تعداد واحد در هر ساختمان: ۲.۱ واحد
                    <br />
                    ساخت‌وساز ویلایی و کم‌ارتفاع{" "}
                  </li>
                  <li>
                    <strong className="text-green-800">
                      • املاک نوساز: ۳۴ واحد
                    </strong>{" "}
                    <br />
                    املاک درحال ساخت: ۱۸ واحد
                    <br />
                    رشد ساخت‌وساز بسیار کند{" "}
                  </li>
                  <li>
                    <strong className="text-purple-800">
                      • زمین بایر: ۶۷ قطعه
                    </strong>{" "}
                    <br />
                    پتانسیل بالا برای توسعه آینده{" "}
                  </li>
                  <li>
                    <strong className="text-blue-800">
                      • املاک غیرقابل سکونت: ۱۴۱ واحد
                    </strong>{" "}
                    <br />
                    بافت فرسوده و نیازمند بازسازی{" "}
                  </li>
                </ul>
              }
            />
            <p className="font-modam text-base md:leading-loose lg:leading-loos text-gray-800 ">
              <strong>
                "شهید بهشتی شمالی با بافتی تاریخی و فرسوده، پتانسیل بالایی برای
                بازآفرینی شهری دارد، اما روند ساخت‌وساز در آن بسیار کند و ناچیز
                است. "
              </strong>
            </p>
          </div>

          <motion.div
            className="flex- flex-col gap-3 border col-span-3  bg-white/50 backdrop-blur-md rounded-2xl shadow-lg mt-3  sm:px-4 md:px-4 "
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            {/* دکمه‌ها و سلکت نوع نمودار */}
            <div className="flex flex-row justify-between gap-2 lg:max-w-[660px] mx-auto  px-4 sm:px-6 md:px-10 mt-5">
              {/* دکمه‌ها - در یک طرف */}
              <div className="flex gap-1 w-full ">
                {[
                  { label: "قدمت", value: "ghemat" },
                  { label: "طبقات", value: "tabaghat" },
                ].map((btn) => (
                  <Button
                    key={btn.value}
                    onClick={() => setSelectedComponent(btn.value)}
                    variant={
                      selectedComponent === btn.value ? "default" : "outline"
                    }
                    className="w-30 text-sm sm:text-base"
                  >
                    {btn.label}
                  </Button>
                ))}
              </div>

              {/* سلکت - در سمت دیگر */}
              <div className="w-full grid  justify-end">
                <select
                  value={chartType}
                  onChange={(e) => setChartType(e.target.value)}
                  className=" h-10 px-1 py-1 rounded-xl   self-end text-sm sm:text-base font-medium text-white bg-[var(--text)] hover:bg-[var(--sidebar)] transition"
                >
                  <option value="bar">نمودار میله‌ای</option>
                  <option value="line">نمودار خطی</option>
                  <option value="pie">نمودار دایره‌ای</option>
                </select>
              </div>
            </div>

            {/* نمایش نمودار انتخاب‌شده */}
            <div className="w-full lg:max-w-[600px] mx-auto ">
              {selectedComponent === "tabaghat" && (
                <FloorChartSelector chartType={chartType} />
              )}

              {selectedComponent === "ghemat" && (
                <GhedmatChartSelector chartType={chartType} />
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="col-span-1 md:col-span-2 shadow-md mt-3"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <MapAnalysis />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default PhysicalAnalysis;
