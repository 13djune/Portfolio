import React from "react";
import CV_ES from "../../assets/docs/CV_ES.pdf";
import CV_EN from "../../assets/docs/CV_EN.pdf";
import FancyButton from "../FancyButton";
import { DownloadIcon } from '../icons/Pixelarticons';
const DownloadButtons = () => {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-5 justify-center md:justify-start">
      <FancyButton
        icon={<DownloadIcon className="w-5 h-5 mr-2 fill-text shrink-0" />}
        label="Descargar CV (ES)"
        href={CV_ES}
        download="CV_BelenCastillo_Espanol.pdf"
        className="font-bit px-4 py-2.5 text-text rounded-lg flex flex-row items-center justify-center w-full sm:w-auto whitespace-nowrap"
      />

      <FancyButton
        icon={<DownloadIcon className="w-5 h-5 mr-2 fill-text shrink-0" />}
        label="Download CV (EN)"
        href={CV_EN}
        download="CV_BelenCastillo_English.pdf"
        className="font-bit px-4 py-2.5 text-text rounded-lg flex flex-row items-center justify-center w-full sm:w-auto whitespace-nowrap"
      />
    </div>
  );
};

export default DownloadButtons;
