import TabButton from "../Button/TabButton";
import TabGroup from "./TabGroup";
export default function TabNavigation({ tabs, activeTab, onTabChange }){
  return (
    <TabGroup>
      {tabs.map((tab) => (
        <TabButton
          key={tab.id}
          active={activeTab === tab.id}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </TabButton>
      ))}
    </TabGroup>
  );
};