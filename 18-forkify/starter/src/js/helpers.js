// yeh helper type function jo pura application call karega
import { async } from 'regenerator-runtime';
import { TIMEOUT_SEC } from './config';

//timer helper function
export const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long! Timeout after ${s} second`));
    }, s * 1000);
  });
};

//
// get json ka function
export const getJSON = async function (url) {
  try {
    const res = await Promise.race([fetch(url), timeout(TIMEOUT_SEC)]);
    const data = await res.json();
    // console.log(res, data);
    if (!res.ok)
      throw new Error(`${data.message} throwing error in try${res.status}`);
    return data;
  } catch (err) {
    throw err;
    //console.error(err);
  }
};
