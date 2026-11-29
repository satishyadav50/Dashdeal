import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Breadcrum from "../../Components/Breadcrum";
import { getSetting } from "../../Redux/ActionCreators/SettingActionCreators";

export default function TermsAndConditionPage() {
   let [settingData, setSettingData] = useState({
        
    })

    let SettingStateData = useSelector(state => state.SettingStateData)
    let dispatch = useDispatch()

    useEffect(() => {
        (() => {
            dispatch(getSetting())
            if (SettingStateData.length) {
                let item = {}
                Object.keys(settingData).forEach(key => {
                    item[key] = SettingStateData[0][key] ? SettingStateData[0][key] : settingData[key]
                })
                setSettingData({ ...item })
            }
        })()
    }, [SettingStateData.length])
    return (
        <>
            <Breadcrum title="Terms And Condition" />

            <div className="container-fluid my-5">
                <div
                    dangerouslySetInnerHTML={{
                        __html: settingData.termsAndCondition
                    }}
                />
            </div>
        </>
    );
}