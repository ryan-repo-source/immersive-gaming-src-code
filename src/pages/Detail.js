import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import prd from "../DummyData/data.json";
const Detail = () => {
  const { id } = useParams();
  const [pro, setPro] = useState(null);
  useEffect(() => {
    setPro(prd.filter((p) => p.id == id));
  }, [id]);
  console.log(pro, id);
  return (
    <>
      <h1>{pro && pro[0].title}</h1>

      <div>
        <Link to="/detail/1">PRD 1</Link>
        <Link to="/detail/2">PRD 2</Link>
        <Link to="/detail/3">PRD 3</Link>
        <Link to="/detail/4">PRD 4</Link>
        <Link to="/detail/5">PRD 5</Link>
        <Link to="/detail/6">PRD 6</Link>
        <Link to="/detail/7">PRD 7</Link>
        <Link to="/detail/8">PRD 8</Link>
        <Link to="/detail/9">PRD 9</Link>
        <Link to="/detail/10">PRD 10</Link>
        <Link to="/detail/11">PRD 11</Link>
      </div>
    </>
  );
};

export default Detail;
