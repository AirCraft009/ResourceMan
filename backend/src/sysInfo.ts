import * as sys from 'systeminformation'
import {Systeminformation} from "systeminformation";
import CurrentLoadCpuData = Systeminformation.CurrentLoadCpuData;
import CurrentLoadData = Systeminformation.CurrentLoadData;

type SystemUsage = {
    CpuLoad:    CurrentLoadData
    GPULoad?:   GPULoadPlaceholder
    timeStamp:  String,
}

type GPULoadPlaceholder = {
}

async function getCurrentUsage() : Promise<SystemUsage> {
    let data = await sys.currentLoad()
    return {
        timeStamp   :   "2026-30-6-11-08",
        CpuLoad     :   data
    }
}