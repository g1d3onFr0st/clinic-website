import { useAppContext } from "@/integrations/context/useAppContext";

export function Footer() {
  const { T } = useAppContext();
  return (
    <footer className="flex justify-center items-center">
      <p>{T("footer")}</p>
      {/* <div>
        <a href="https://commons.wikimedia.org/wiki/File:Appendectomy1.jpg">
          Hic et nunc
        </a>
        ,{" "}
        <a href="https://creativecommons.org/licenses/by-sa/3.0">
          CC BY-SA 3.0
        </a>
        , via Wikimedia Commons{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Post_cholecystectomy_007.jpg">
          Jose Amadeu Jacinto Pinto
        </a>
        ,{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0">
          CC BY-SA 4.0
        </a>
        , via Wikimedia Commons
        <a href="https://commons.wikimedia.org/wiki/File:Digestive_system_-_Mixed_hernia_--_Smart-Servier.png">
          Laboratoires Servier
        </a>
        ,{" "}
        <a href="https://creativecommons.org/licenses/by-sa/3.0">
          CC BY-SA 3.0
        </a>
        , via Wikimedia Commons
        <a href="https://commons.wikimedia.org/wiki/File:Diseases_of_the_dog_and_their_treatment_(1911)_(14598263449).jpg">
          Internet Archive Book Images
        </a>
        , No restrictions, via Wikimedia
        <a href="https://commons.wikimedia.org/wiki/File:Right_hemicolectomy.png">
          EvanWorse
        </a>
        ,{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0">
          CC BY-SA 4.0
        </a>
        , via Wikimedia Commons
        <a href="https://commons.wikimedia.org/wiki/File:Proximal_gastrectomy.png">
          ignis
        </a>
        ,{" "}
        <a href="http://creativecommons.org/licenses/by-sa/3.0/">
          CC BY-SA 3.0
        </a>
        , via Wikimedia Commons
        <a href="https://commons.wikimedia.org/wiki/File:Splenectomy-scar.jpg">
          Sergej Ioffe
        </a>
        , Public domain, via Wikimedia Commons
        <a href="https://commons.wikimedia.org/wiki/File:Exploratory_Laparotomy_Scar_(02).jpg">
          jessica raphaela
        </a>
        ,{" "}
        <a href="https://creativecommons.org/licenses/by-sa/2.0">
          CC BY-SA 2.0
        </a>
        , via Wikimedia Commons
        <a href="https://commons.wikimedia.org/wiki/File:Abdominal_Tuberculosis_With_a_Cocoon_P03.png">
          Arif Hussain Sarmast, Hakim Irfan Showkat, Afaq Sherwani, Mohammad
          Yousuf Kachroo, Fazl Q Parray
        </a>
        , <a href="https://creativecommons.org/licenses/by/2.5">CC BY 2.5</a>,
        via Wikimedia Commons
        <a href="https://commons.wikimedia.org/wiki/File:Kidney_tm_Color_MRI_20.jpg">
          © Nevit Dilmen
        </a>
        ,{" "}
        <a href="https://creativecommons.org/licenses/by-sa/3.0">
          CC BY-SA 3.0
        </a>
        , via Wikimedia Commons
        <a href="https://commons.wikimedia.org/wiki/File:Galleinsteinperforation_mit_Duendarmnekrose_-_CT_-_axial_-_018.jpg">
          Hellerhoff
        </a>
        ,{" "}
        <a href="https://creativecommons.org/licenses/by-sa/3.0">
          CC BY-SA 3.0
        </a>
        , via Wikimedia Commons
        <a href="https://commons.wikimedia.org/wiki/File:Diagram_showing_the_part_of_the_bowel_removed_with_a_left_hemicolectomy_CRUK_317_pl.svg">
          FæCancer_Research_UK_uploaderderivative work: M1llx (zgłoś błąd)
        </a>
        ,{" "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0">
          CC BY-SA 4.0
        </a>
        , via Wikimedia Commons
      </div> */}
    </footer>
  );
}
