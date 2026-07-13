import { useRef } from "react";
import styles from "./ProjectCard.module.scss";

const projects = [
  { name:"R-Sport Ecommerce", link:"https://r-sport-ecommerce-frontend.vercel.app/"},
  { name:"Restaurant Website", link:"https://restaurant-website-eta-six.vercel.app/"},
  { name:"PortfolioGBT", link:"https://portfolio-gbt.vercel.app/"},
  { name:"Matrix Portfolio v1", link:"https://developer-portfolio-mu-five.vercel.app/"},
  { name:"Matrix Portfolio v2", link:"https://matrix-portfolio-v2-five.vercel.app/"},
  { name:"DaVinci AI Front-End", link:"https://davinci-ai-front-end.vercel.app/"},
  { name:"Users-Posts-Blog App", link:"https://users-posts-blog-app-react-ts.vercel.app/"},
  { name:"Turkey Weather App", link:"https://open-weather-with-turkey-map.vercel.app/"},
];


function ProjectCard(){

    const sliderRef = useRef(null);


    const scroll = (direction)=>{

        sliderRef.current.scrollBy({
            left: direction * 180,
            behavior:"smooth"
        });

    };


    return (

        <div className={styles.card}>


            <div className={styles.header}>

                <h3>Projelerim</h3>

                <p>
                    Geliştirdiğim Projeler:
                </p>

            </div>



            <div className={styles.slider}>


                <button
                    className={styles.arrow}
                    onClick={()=>scroll(-1)}
                >
                    ‹
                </button>


                <div
                    className={styles.window}
                    ref={sliderRef}
                >


                    <div className={styles.track}>


                        {projects.map((project,index)=>(

                            <a
                                key={index}
                                href={project.link}
                                className={styles.projectItem}
                            >

                                <span>
                                    {project.name}
                                </span>


                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path d="M7 17l9.2-9.2M17 17V7H7"/>
                                </svg>


                            </a>

                        ))}


                    </div>


                </div>



                <button
                    className={styles.arrow}
                    onClick={()=>scroll(1)}
                >
                    ›
                </button>


            </div>


        </div>

    );

}


export default ProjectCard;