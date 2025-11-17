import { useState } from "react";
import Card from "./ui/Card";
import Button from "./ui/Button";
import Divider from "./ui/Divider";
import HeaderContainer from "./ui/HeaderContainer";
import PageItem from "./ui/PageItem";

const Home: React.FC = () => {
  const [pageCheckboxes, setPageCheckboxes] = useState<boolean[]>([
    false,
    true,
    true,
    true,
  ]);

  const checkedCount = pageCheckboxes.filter(Boolean).length;
  const totalCount = pageCheckboxes.length;

  const masterChecked = checkedCount === totalCount && totalCount > 0;
  const masterIndeterminate = checkedCount > 0 && checkedCount < totalCount;

  const handleMasterCheckboxChange = () => {
    const newCheckedState = !masterChecked && !masterIndeterminate;
    setPageCheckboxes(new Array(totalCount).fill(newCheckedState));
  };

  const handlePageCheckboxChange = (index: number) => {
    const newCheckboxes = [...pageCheckboxes];
    newCheckboxes[index] = !newCheckboxes[index];
    setPageCheckboxes(newCheckboxes);
  };

  const handleDoneClick = () => {
    const selectedPages = pageCheckboxes
      .map((checked, index) => (checked ? `Page ${index + 1}` : null))
      .filter(Boolean);

    alert(`Selected pages: ${selectedPages.join(", ")}`);
  };

  return (
    <Card className="flex flex-col gap-2.5 py-2.5 px-4">
      <HeaderContainer
        title="All pages"
        checked={masterChecked}
        indeterminate={masterIndeterminate}
        onChange={handleMasterCheckboxChange}
        ariaLabel="Select all pages"
      />

      <Divider />

      <div>
        {pageCheckboxes.map((checked, index) => (
          <PageItem
            key={index}
            pageNumber={index + 1}
            checked={checked}
            onChange={() => handlePageCheckboxChange(index)}
          />
        ))}
      </div>

      <Divider />

      <div className="py-2.5">
        <Button onClick={handleDoneClick}>
          Done
        </Button>
      </div>
    </Card>
  );
};

export default Home;
