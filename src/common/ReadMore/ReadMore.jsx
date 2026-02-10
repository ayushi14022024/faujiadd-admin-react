import React from "react";
import ReactReadMoreReadLess from "react-read-more-read-less"


const ReadMore = ({description}) => {
  return (
    <ReactReadMoreReadLess
      charLimit={30}
      readMoreText={"Read more ▼"}
      readLessText={"Read less ▲"}
    >
      {description}
    </ReactReadMoreReadLess>
  );
};

export default ReadMore;
