import { useState } from "react";
import BaseCard from "../Card/BaseCard";
import CardHeader from "../Card/CardHeader";
import TabNavigation from "../Tab/TabNavigation";
import CardBody from "../Card/CardBody";
import CardContent from "../Card/CardContent";
import CardFooter from "../Card/CardFooter";
import Divider from "../Divider/Divider";
import vector from "../../assets/Vector.png"
import frame from "../../assets/frame.png"
export default function AboutMeWidget(){
  const [activeTab, setActiveTab] = useState('about');
  const tabsData = [
    {
      id: 'about',
      label: 'About Me',
      content: "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.\n\nI was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a..."
    },
    {
      id: 'experiences',
      label: 'Experiences',
      content: "Throughout my career at Salesforce, I've had the opportunity to work with diverse clients across various industries.\n\nI specialize in helping businesses transform their customer relationships through innovative CRM solutions. My approach focuses on understanding unique business needs and delivering tailored strategies that drive growth."
    },
    {
      id: 'recommended',
      label: 'Recommended',
      content: "Here are some resources and tools I recommend for maximizing your Salesforce experience:\n\nTrailhead for continuous learning, Salesforce Community for networking, and various AppExchange solutions that can enhance your workflow and productivity."
    }
  ];

  const activeTabContent = tabsData.find(tab => tab.id === activeTab)?.content || '';

  return (
    <BaseCard>
    <div className="flex items-center">
        <img src={vector} alt="" className="w-8 h-8 ml-2"/>
      <CardHeader>
        <TabNavigation 
          tabs={tabsData}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </CardHeader>
    </div>

     <div className="flex items-center">
     <img src={frame} alt="" className="w-10 h-10 ml-2"/>
      <CardBody>
        <CardContent>
          <p className="textColor leading-relaxed whitespace-pre-line">
            {activeTabContent}
          </p>
        </CardContent>
      </CardBody>
     </div>

      <CardFooter>
        <Divider />
      </CardFooter>
    </BaseCard>
  );
};