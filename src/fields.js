export const INFO = [["no","Report No"],["name","Customer Name"],["phone","Contact Number"],["addr","Site Address"],["date","Service Date","date"],["site","Site Type"],["cap","Solar Capacity"],["panels","Number of Panels"],["inv","Inverter Brand"]];
export const FEEDBACK = [["sat","Customer Satisfaction"],["sup","Supervisor Name"]];
export const CHECKS = ["Solar Panel Cleaning","Visual Inspection","Electrical Inspection","Preventive Maintenance","Inverter Inspection","Performance Assessment","Panel Surface Condition","Panel Glass Crack Check","Frame Condition","Mounting Structure","Rust / Corrosion Check","DC Cable Condition","MC4 Connector Check","Earthing Check","Junction Box Check","Inverter Status","Error Code Check","Safety Labels Check"];
export const OPTIONS = ["Yes","No","N/A","Satisfactory","Ok","Attention Required"];
export const PHOTO_GROUPS = ["Before Cleaning Photos","After Cleaning Photos","Fault Photos"];
export const blank = () => Object.fromEntries([
  ...[...INFO, ...FEEDBACK].map(([k]) => [k, ""]), ["issues", ""], ["recs", ""],
  ...CHECKS.map((_, i) => ["c" + i, i < 6 ? "Yes" : [12, 15, 16].includes(i) ? "Ok" : "Satisfactory"]),
]);
