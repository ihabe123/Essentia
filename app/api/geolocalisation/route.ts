import { NextApiRequest, NextApiResponse } from "next";

export default async function GET(req:NextApiRequest,res:NextApiResponse){
    const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
    const response = await fetch(`https://ipinfo.io/${ip}/json?token=6d990d212cb17f`);
  const data = await response.json();

  res.status(200).json({ country: data.country });
}