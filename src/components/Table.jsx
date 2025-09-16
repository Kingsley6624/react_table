import React, { useState } from "react";
import data from "../data/data.json";

const Table = () => {
  const [search, setSearch] = useState("");
  return (
    <div className="flex flex-col w-full px-3 md:px-[5%] py-12 gap-5">
      <h1 className="text-center text-2xl font-bold">Contact Keeper</h1>
      <form>
        <input
          className="p-3 rounded-lg border w-full"
          type="text"
          placeholder="search your contact"
          onChange={(e) => setSearch(e.target.value)}
        />
      </form>
      <table>
        <thead>
          <tr>
            <th className="text-left">FirstName</th>
            <th className="text-left">LastName</th>
            <th className="text-left">Email</th>
            <th className="text-left">Phone</th>
          </tr>
        </thead>

        <tbody>
          {data
            .filter((item) => {
              // return search.toLowerCase() === ""
              //   ? item
              //   : item.first_name.toLowerCase().includes(search.toLowerCase());
              const query = search.toLowerCase().trim();
              const first = item.first_name.toLowerCase();
              const last = item.last_name.toLowerCase();
              const fullName = `${first} ${last}`;
              const reversfull = `${last} ${first}`;
              if (query === "") return true;
              return (
                first.includes(query) ||
                last.includes(query) ||
                fullName.includes(query) ||
                reversfull.includes(query)
              );
            })
            .map((item) => (
              <tr key={item.id} className="bg-white odd:bg-gray-100">
                <td>{item.first_name}</td>
                <td>{item.last_name}</td>
                <td>{item.email}</td>
                <td>{item.phone}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
