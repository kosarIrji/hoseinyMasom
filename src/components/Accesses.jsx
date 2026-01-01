/* eslint-disable no-unused-vars */
import { motion, AnimatePresence } from "framer-motion";
import AccsessesArzeMabar from "./AccessesArzeMabar";
import AccsessesKyfiatMabar from "./AccsessesKyfiatMabar";
import MapStreet from "./MapStreet";
import { Map, TrafficConeIcon } from "lucide-react";
import { Button } from "./Button";

import { useState } from "react";

export default function Accesses() {
  const [selectedComponent, setSelectedComponent] = useState("key");

  return (
    <section className="w-full ">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
        {/* باکس توضیحات */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className=" rounded-2xl shadow-sm p-5 border lg:col-span-3 bg-white/50 backdrop-blur-md "
        >
          <h3 className="text-3xl    w-full flex flex-row-reverse aling-centeritems-center text-right justify-end gap-2  font-modam font-extrabold   text-[var(--text)] mb-4 leading-snug">
            تحلیل دسترسی و کیفیت معابر
            <span>
              <Map size={28} />
            </span>
          </h3>
          <p className="md:leading-loose lg:leading-loose font-modam  text-justify text-base  ">
            محله شهید بهشتی شمالی از{" "}
            <strong className="text-green-800">دسترسی مناسبی</strong> به شبکه
            معابر اصلی برخوردار است. خیابان‌ هایی مانند طالقانی شرقی ({" "}
            <strong>پرترافیک و تجاری</strong> )، بلوار شهدا ({" "}
            <strong>پررفت ‌و آمد</strong> )، هفده شهریور ({" "}
            <strong>با عرض مناسب و ترافیک روان</strong> ) و شهید بهشتی شمالی ({" "}
            <strong>با ترافیک متعادل </strong> ) نقش مهمی در ارتباطات شهری
            دارند. اما در مقابل، معابر داخلی عملکرد ضعیفی دارند؛ اغلب{" "}
            <strong>باریک، کم ‌عرض</strong> (عمدتاً ۶ تا ۸ متری)، دارای
            <strong> شیب تند و بن ‌بست ‌های</strong> متعدد هستند.
          </p>
          <div className="bg-white/40 border-r-4 border-[var(--sidebar)] shadow-md mb-2 mt-2 p-2">
            <p className="font-modam text-base md:leading-loose lg:leading-loose text-gray-800 text-justify  ">
              <span className="font-bold flex gap-1 text-base text-[var(--sidebar)] ">
                <TrafficConeIcon size={22} className="text-[var(--sidebar)]" />
                جریان ترافیکی در محله شهید بهشتی شمالی:
              </span>
              خیابان‌ هایی مانند <strong>منصور حصاری و صفا</strong>، به‌دلیل عرض کم، شیب و کاربری
              ‌های <strong className="text-red-800">تجاری و مختلط</strong>، در ساعات پرتردد با گره‌ های ترافیکی مواجه‌
              اند. تنها برخی معابر مانند <strong className="text-green-800">سید جمال از ترافیک روان</strong> برخوردارند.
              میانگین امتیاز کیفیت معابر در این محله ۲.۵ است که نشان‌ دهنده
              وضعیت نامطلوب معابر داخلی است.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className=" rounded-2xl shadow-sm p-5 border lg:col-span-2 lg:leading-loose bg-white/50 backdrop-blur-md "
        >
          <div className="flex flex-wrap justify-center gap-3 mb-2">
            {[
              { label: "عرض معبر", value: "arze" },
              { label: "کیفیت معبر", value: "key" },
            ].map((btn) => (
              <Button
                key={btn.value}
                onClick={() => setSelectedComponent(btn.value)}
                variant={
                  selectedComponent === btn.value ? "default" : "outline"
                }
                className="w-28 text-sm"
              >
                {btn.label}
              </Button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {selectedComponent === "arze" && (
              <motion.div
                key="arze"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <AccsessesArzeMabar />
              </motion.div>
            )}

            {selectedComponent === "key" && (
              <motion.div
                key="key"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <AccsessesKyfiatMabar />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* نقشه - کل عرض پایین */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 rounded-xl shadow-sm min-h-[600px] lg:h-full"
        >
          <MapStreet />
        </motion.div>
      </div>
    </section>
  );
}
