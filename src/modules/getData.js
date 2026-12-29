const getData = (str) => {
  return fetch(
    `https://project-df2c1-default-rtdb.firebaseio.com/goods.json?${str ? `search=${str}` : ""}`
  ).then((responce) => {
    return responce.json();
  });
};

export default getData;
