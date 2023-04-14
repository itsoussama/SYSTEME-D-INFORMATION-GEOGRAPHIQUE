import React from "react";

export default function DataHistoryTable() {
    return (
        <>
            <div className="col-span-full bg-white p-9">
                <div className="list-content rounded-my shadow-md">
                    <div className="flex flex-col">
                        <div className="table-content overflow-x-auto sm:-mx-6 lg:-mx-8">
                            <div className="inline-block min-w-full sm:px-6 lg:px-8">
                                <div className="overflow-hidden"></div>
                                <table className="min-w-full text-left text-sm rounded-md overflow-hidden">
                                    <thead
                                        className="border-b bg-fieldDrab-500 text-white font-medium ">
                                        <tr>
                                            <th scope="col" className="px-2 py-4 w-max max-w-xs text-center">Id</th>
                                            <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Secteur</th>
                                            <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Date</th>
                                            <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Status</th>

                                        </tr>
                                    </thead>
                                    <tbody className="divide-y ">
                                        <tr>
                                            <td scope="col" className="px-2 py-4 w-max max-w-xs text-center">1</td>
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Etablissement education</td>
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">27/03/2023</td>
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]"><span className="bg-emerald-200 py-1 px-3 text-emerald-700 rounded-full">Update</span></td>
                                        </tr>
                                        <tr>
                                        <td scope="col" className="px-2 py-4 w-max max-w-xs text-center">2</td>
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Etablissement education</td>
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">26/03/2023</td>
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]"><span className="bg-red-200 py-1 px-3 text-red-700 rounded-full">Deleted</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
} 