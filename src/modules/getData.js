const getData = (str) => {
  // `https://project-df2c1-default-rtdb.firebaseio.com/goods.json?${str ? `search=${str}` : ""}`
  return fetch("https://project-df2c1-default-rtdb.firebaseio.com/goods.json").then((responce) => {
    return responce.json();
  });
};

export default getData;
