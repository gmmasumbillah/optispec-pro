// OptiSpec Pro v4 NOC — Optical Transceiver & NOC Field Suite
// Complete 127-model transceiver catalog including RJ45 Copper datasheet specifications
const BASE_TRANSCEIVERS = [
  { id: 1, mainType: 'SFP', subType: '2.5Gb/s (STM-16/OC-48)', part: '6C-SFP-0401D', rate: '2.5G', wave: '850', source: 'VCSEL+PIN', tx: '-9~-3', rx: '-18', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '300m' },
  { id: 2, mainType: 'SFP', subType: '2.5Gb/s (STM-16/OC-48)', part: '6C-SFP-0401ID', rate: '2.5G', wave: '850', source: 'VCSEL+PIN', tx: '-9~-3', rx: '-18', temp: '-20°C~+85°C', conn: 'LC', ddm: 'with', reach: '300m' },
  { id: 3, mainType: 'SFP', subType: '2.5Gb/s (STM-16/OC-48)', part: '6C-SFP-0402D', rate: '2.5G', wave: '1310', source: 'FP+PIN', tx: '-9~-3', rx: '-18', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '2km' },
  { id: 4, mainType: 'SFP', subType: '2.5Gb/s (STM-16/OC-48)', part: '6C-SFP-0402ID', rate: '2.5G', wave: '1310', source: 'FP+PIN', tx: '-9~-3', rx: '-18', temp: '-40°C~+85°C', conn: 'LC', ddm: 'with', reach: '2km' },
  { id: 5, mainType: 'SFP', subType: '2.5Gb/s (STM-16/OC-48)', part: '6C-SFP-0420D', rate: '2.5G', wave: '1310', source: 'DFB+PIN', tx: '-5~0', rx: '-18', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 6, mainType: 'SFP', subType: '2.5Gb/s (STM-16/OC-48)', part: '6C-SFP-0420ID', rate: '2.5G', wave: '1310', source: 'DFB+PIN', tx: '-5~0', rx: '-18', temp: '-20°C~+85°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 7, mainType: 'SFP', subType: '2.5Gb/s (STM-16/OC-48)', part: '6C-SFP-0440D', rate: '2.5G', wave: '1310', source: 'DFB+PIN', tx: '-2~3', rx: '-20', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 8, mainType: 'SFP', subType: '2.5Gb/s (STM-16/OC-48)', part: '6C-SFP-0440ID', rate: '2.5G', wave: '1310', source: 'DFB+PIN', tx: '-2~3', rx: '-20', temp: '-20°C~+85°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 9, mainType: 'SFP', subType: '2.5Gb/s (STM-16/OC-48)', part: '6C-SFP-0480D', rate: '2.5G', wave: '1550', source: 'DFB+APD', tx: '0~5', rx: '-28', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 10, mainType: 'SFP', subType: '2.5Gb/s (STM-16/OC-48)', part: '6C-SFP-04120D', rate: '2.5G', wave: '1550', source: 'DFB+APD', tx: '2~5', rx: '-30', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '120km' },
  { id: 11, mainType: 'SFP', subType: '1.25Gb/s GbE', part: '6C-SFP-0301D', rate: '1.25G', wave: '850', source: 'VCSEL+PIN', tx: '-9.5~-3', rx: '-18', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '550m' },
  { id: 12, mainType: 'SFP', subType: '1.25Gb/s GbE', part: '6C-SFP-0301ID', rate: '1.25G', wave: '850', source: 'VCSEL+PIN', tx: '-9.5~-3', rx: '-18', temp: '-20°C~+85°C', conn: 'LC', ddm: 'with', reach: '550m' },
  { id: 13, mainType: 'SFP', subType: '1.25Gb/s GbE', part: '6C-SFP-0310D', rate: '1.25G', wave: '1310', source: 'FP+PIN', tx: '-9~-3', rx: '-22', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 14, mainType: 'SFP', subType: '1.25Gb/s GbE', part: '6C-SFP-0310ID', rate: '1.25G', wave: '1310', source: 'FP+PIN', tx: '-9~-3', rx: '-22', temp: '-40°C~+85°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 15, mainType: 'SFP', subType: '1.25Gb/s GbE', part: '6C-SFP-0320D', rate: '1.25G', wave: '1310', source: 'FP+PIN', tx: '-9~-3', rx: '-22', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 16, mainType: 'SFP', subType: '1.25Gb/s GbE', part: '6C-SFP-0320ID', rate: '1.25G', wave: '1310', source: 'FP+PIN', tx: '-9~-3', rx: '-22', temp: '-40°C~+85°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 17, mainType: 'SFP', subType: '1.25Gb/s GbE', part: '6C-SFP-0340D', rate: '1.25G', wave: '1310', source: 'DFB+PIN', tx: '-5~0', rx: '-23', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 18, mainType: 'SFP', subType: '1.25Gb/s GbE', part: '6C-SFP-0340ID', rate: '1.25G', wave: '1310', source: 'DFB+PIN', tx: '-5~0', rx: '-23', temp: '-20°C~+85°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 19, mainType: 'SFP', subType: '1.25Gb/s GbE', part: '6C-SFP-0380D', rate: '1.25G', wave: '1550', source: 'DFB+PIN', tx: '0~5', rx: '-24', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 20, mainType: 'SFP', subType: '1.25Gb/s GbE', part: '6C-SFP-0380ID', rate: '1.25G', wave: '1550', source: 'DFB+PIN', tx: '0~5', rx: '-24', temp: '-20°C~+85°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 21, mainType: 'SFP', subType: '1.25Gb/s GbE', part: '6C-SFP-03120D', rate: '1.25G', wave: '1550', source: 'DFB+APD', tx: '0~5', rx: '-32', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '120km' },
  { id: 22, mainType: 'SFP', subType: '1.25Gb/s GbE', part: '6C-SFP-03120ID', rate: '1.25G', wave: '1550', source: 'DFB+APD', tx: '0~5', rx: '-32', temp: '-20°C~+85°C', conn: 'LC', ddm: 'with', reach: '120km' },
  { id: 23, mainType: 'SFP', subType: '1.25Gb/s GbE', part: '6C-SFP-03150D', rate: '1.25G', wave: '1550', source: 'DFB+APD', tx: '1~5', rx: '-35', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '150km' },
  { id: 24, mainType: 'SFP', subType: 'SFP/SFP+ Cu', part: '6C-SFP-T', rate: '10/100/1000M', wave: 'Copper (Cat5e)', source: 'Marvell 88E1111 PHY', tx: 'IEEE 802.3ab', rx: '1.05W', temp: '0°C~+70°C', conn: 'RJ45', ddm: 'without', reach: '100m' },
  { id: 25, mainType: 'SFP', subType: 'SFP/SFP+ Cu', part: '6C-SFP-M', rate: '1000M', wave: 'Copper (Cat5e)', source: '1000BASE-T PHY', tx: 'IEEE 802.3z/ab', rx: '1.0W', temp: '0°C~+70°C', conn: 'RJ45', ddm: 'without', reach: '100m' },
  { id: 26, mainType: 'SFP', subType: 'SFP/SFP+ Cu', part: '6C-SFP-F', rate: '10/100M', wave: 'Copper (Cat5)', source: '100BASE-FX/TX PHY', tx: 'IEEE 802.3u', rx: '0.8W', temp: '0°C~+70°C', conn: 'RJ45', ddm: 'without', reach: '100m' },
  { id: 27, mainType: 'SFP', subType: 'SFP/SFP+ Cu', part: '6C-SFP-10G-T', rate: '1G/10G', wave: 'Copper (Cat6a/7)', source: '10GBASE-T PHY', tx: 'IEEE 802.3an', rx: '2.5W', temp: '0°C~+70°C', conn: 'RJ45', ddm: 'without', reach: '30m' },
  { id: 28, mainType: 'SFP', subType: 'SGMII SFP', part: '6C-SGMII-02', rate: '1000Mto100M', wave: '1310', source: 'FP+PIN', tx: '-17~-8', rx: '-31', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '2km' },
  { id: 29, mainType: 'SFP', subType: 'SGMII SFP', part: '6C-SGMII-10', rate: '1000Mto100M', wave: '1310', source: 'FP+PIN', tx: '-15~-8', rx: '-34', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 30, mainType: 'SFP', subType: 'BIDI 2.5G SFP', part: '6C-WDM-0320AD', rate: '2.5G', wave: 'Tx1310/Rx1550', source: 'DFB+PIN', tx: '-5~0', rx: '-18', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 31, mainType: 'SFP', subType: 'BIDI 2.5G SFP', part: '6C-WDM-0320BD', rate: '2.5G', wave: 'Tx1550/Rx1310', source: 'DFB+PIN', tx: '-5~0', rx: '-18', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 32, mainType: 'SFP', subType: 'BIDI 2.5G SFP', part: '6C-WDM-0340AD', rate: '2.5G', wave: 'Tx1310/Rx1550', source: 'DFB+PIN', tx: '-2~3', rx: '-20', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 33, mainType: 'SFP', subType: 'BIDI 2.5G SFP', part: '6C-WDM-0340BD', rate: '2.5G', wave: 'Tx1550/Rx1310', source: 'DFB+PIN', tx: '-2~3', rx: '-20', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 34, mainType: 'SFP', subType: 'BIDI 2.5G SFP', part: '6C-WDM-0380AD', rate: '2.5G', wave: 'Tx1490/Rx1550', source: 'DFB+PIN', tx: '0~5', rx: '-28', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 35, mainType: 'SFP', subType: 'BIDI 2.5G SFP', part: '6C-WDM-0380BD', rate: '2.5G', wave: 'Tx1550/Rx1490', source: 'DFB+PIN', tx: '0~5', rx: '-28', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 36, mainType: 'SFP', subType: 'BIDI 2.5G SFP', part: '6C-WDM-03120AD', rate: '2.5G', wave: 'Tx1490/Rx1550', source: 'DFB+APD', tx: '2~5', rx: '-30', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '120km' },
  { id: 37, mainType: 'SFP', subType: 'BIDI 2.5G SFP', part: '6C-WDM-03120BD', rate: '2.5G', wave: 'Tx1550/Rx1490', source: 'DFB+APD', tx: '2~5', rx: '-30', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '120km' },
  { id: 38, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM-0203AD', rate: '1.25G', wave: 'Tx1310/Rx1550', source: 'FP+PIN', tx: '-12~-6', rx: '-21', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '3km' },
  { id: 39, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM-0203AID', rate: '1.25G', wave: 'Tx1310/Rx1550', source: 'FP+PIN', tx: '-12~-6', rx: '-21', temp: '-40°C~+85°C', conn: 'LC', ddm: 'with', reach: '3km' },
  { id: 40, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM-0203BD', rate: '1.25G', wave: 'Tx1550/Rx1310', source: 'FP+PIN', tx: '-12~-6', rx: '-21', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '3km' },
  { id: 41, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM-0203BID', rate: '1.25G', wave: 'Tx1550/Rx1310', source: 'FP+PIN', tx: '-12~-6', rx: '-21', temp: '-40°C~+85°C', conn: 'LC', ddm: 'with', reach: '3km' },
  { id: 42, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM-0220AD', rate: '1.25G', wave: 'Tx1310/Rx1550', source: 'FP+PIN', tx: '-9~-3', rx: '-22', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 43, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM-0220AID', rate: '1.25G', wave: 'Tx1310/Rx1550', source: 'FP+PIN', tx: '-9~-3', rx: '-22', temp: '-40°C~+85°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 44, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM-0220BD', rate: '1.25G', wave: 'Tx1550/Rx1310', source: 'DFB+PIN', tx: '-9~-3', rx: '-22', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 45, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM-0220BID', rate: '1.25G', wave: 'Tx1550/Rx1310', source: 'DFB+PIN', tx: '-9~-3', rx: '-22', temp: '-40°C~+85°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 46, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM20-1413D', rate: '1.25G', wave: 'Tx1490/Rx1310', source: 'DFB+PIN', tx: '-9~-3', rx: '-23', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 47, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM-0240AD', rate: '1.25G', wave: 'Tx1310/Rx1550', source: 'DFB+PIN', tx: '-5~0', rx: '-23', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 48, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM-0240BD', rate: '1.25G', wave: 'Tx1550/Rx1310', source: 'DFB+PIN', tx: '-5~0', rx: '-23', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 49, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM-0280AD', rate: '1.25G', wave: 'Tx1490/Rx1550', source: 'DFB+APD', tx: '-2~3', rx: '-24', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 50, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM-0280BD', rate: '1.25G', wave: 'Tx1550/Rx1490', source: 'DFB+APD', tx: '-2~3', rx: '-24', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 51, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM-02120AD', rate: '1.25G', wave: 'Tx1490/Rx1550', source: 'DFB+APD', tx: '0~5', rx: '-30', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '120km' },
  { id: 52, mainType: 'SFP', subType: 'BIDI 1.25G SFP', part: '6C-WDM-02120BD', rate: '1.25G', wave: 'Tx1550/Rx1490', source: 'DFB+APD', tx: '0~5', rx: '-30', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '120km' },
  { id: 53, mainType: 'SFP', subType: 'SC BIDI 1.25G', part: '6C-WDM-0203ASD', rate: '1.25G', wave: 'Tx1310/Rx1550', source: 'FP+PIN', tx: '-12~-6', rx: '-21', temp: '0°C~+70°C', conn: 'SC', ddm: 'with', reach: '3km' },
  { id: 54, mainType: 'SFP', subType: 'SC BIDI 1.25G', part: '6C-WDM-0203BSD', rate: '1.25G', wave: 'Tx1550/Rx1310', source: 'FP+PIN', tx: '-12~-6', rx: '-21', temp: '0°C~+70°C', conn: 'SC', ddm: 'with', reach: '3km' },
  { id: 55, mainType: 'SFP', subType: 'SC BIDI 1.25G', part: '6C-WDM-0220ASD', rate: '1.25G', wave: 'Tx1310/Rx1550', source: 'FP+PIN', tx: '-9~-3', rx: '-22', temp: '0°C~+70°C', conn: 'SC', ddm: 'with', reach: '20km' },
  { id: 56, mainType: 'SFP', subType: 'SC BIDI 1.25G', part: '6C-WDM-0220BSD', rate: '1.25G', wave: 'Tx1550/Rx1310', source: 'DFB+PIN', tx: '-9~-3', rx: '-22', temp: '0°C~+70°C', conn: 'SC', ddm: 'with', reach: '20km' },
  { id: 57, mainType: 'SFP', subType: 'CSFP', part: 'CSFP-1.25G-LX-1314', rate: '1.25G/1.25G', wave: 'Tx1310/Rx1490', source: 'DFB+PIN', tx: '-9~-3', rx: '-21', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 58, mainType: 'SFP', subType: 'CSFP', part: 'CSFP-1.25G-LX-1413', rate: '1.25G/1.25G', wave: 'Tx1490/Rx1310', source: 'DFB+PIN', tx: '-9~-3', rx: '-21', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 59, mainType: 'SFP', subType: 'CSFP', part: 'CSFP-1.25G-LH-1315', rate: '1.25G/1.25G', wave: 'Tx1310/Rx1550', source: 'DFB+PIN', tx: '-9~-3', rx: '-22', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 60, mainType: 'SFP', subType: 'CSFP', part: 'CSFP-1.25G-LH-1513', rate: '1.25G/1.25G', wave: 'Tx1550/Rx1310', source: 'DFB+PIN', tx: '-9~-3', rx: '-22', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 61, mainType: 'SFP', subType: 'CWDM SFP', part: 'CWDM-2.5G-80D-XX', rate: '2.5G', wave: '1270~1610', source: 'DFB+APD', tx: '0~5', rx: '-28', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 62, mainType: 'SFP', subType: 'CWDM SFP', part: 'CWDM-2.5G-120D-XX', rate: '2.5G', wave: '1270~1610', source: 'DFB+APD', tx: '0~5', rx: '-30', temp: '-40°C~+85°C', conn: 'LC', ddm: 'with', reach: '120km' },
  { id: 63, mainType: 'SFP', subType: 'CWDM SFP', part: 'CWDM-1.25G-80D-XX', rate: '1.25G', wave: '1270~1610', source: 'DFB+APD', tx: '-2~3', rx: '-24', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 64, mainType: 'SFP', subType: 'CWDM SFP', part: 'CWDM-1.25G-120D-XX', rate: '1.25G', wave: '1470~1610', source: 'DFB+APD', tx: '-2~3', rx: '-32', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '120km' },
  { id: 65, mainType: 'SFP', subType: 'CWDM SFP', part: 'CWDM-1.25G-160D-XX', rate: '1.25G', wave: '1470~1610', source: 'DFB+APD', tx: '1~5', rx: '-35', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '160km' },
  { id: 66, mainType: 'SFP', subType: 'DWDM SFP', part: 'DWDM-2.5G-80-XX', rate: '2.5G', wave: 'DWDM C-Band', source: 'DFB+APD', tx: '0~5', rx: '-28', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 67, mainType: 'SFP', subType: 'DWDM SFP', part: 'DWDM-2.5G-120-XX', rate: '2.5G', wave: 'DWDM C-Band', source: 'DFB+APD', tx: '0~5', rx: '-30', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '120km' },
  { id: 68, mainType: 'SFP', subType: 'DWDM SFP', part: 'DWDM-1.25G-80-XX', rate: '1.25G', wave: 'DWDM C-Band', source: 'DFB+APD', tx: '-2~3', rx: '-24', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 69, mainType: 'SFP', subType: 'DWDM SFP', part: 'DWDM-1.25G-120-XX', rate: '1.25G', wave: 'DWDM C-Band', source: 'DFB+APD', tx: '0~5', rx: '-32', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '120km' },
  { id: 70, mainType: 'XFP', subType: '10G XFP', part: '6C-XFP-SR', rate: '10G', wave: '850', source: 'VCSEL+PIN', tx: '-6.5~-0.5', rx: '-11.1', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '300m' },
  { id: 71, mainType: 'XFP', subType: '10G XFP', part: '6C-XFP-LR', rate: '10G', wave: '1310', source: 'DFB+PIN', tx: '-6.5~-0.5', rx: '-14.4', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 72, mainType: 'XFP', subType: '10G XFP', part: '6C-XFP-ER', rate: '10G', wave: '1550', source: 'EML+PIN', tx: '-2~4', rx: '-15.8', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 73, mainType: 'XFP', subType: '10G XFP', part: '6C-XFP-ZR', rate: '10G', wave: '1550', source: 'EML+APD', tx: '0~+5', rx: '-24', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 74, mainType: 'XFP', subType: '10G XFP', part: '6C-XFP-ZR+', rate: '10G', wave: '1550', source: 'EML+APD', tx: '0~5', rx: '-25', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '100km' },
  { id: 75, mainType: 'XFP', subType: 'BIDI XFP', part: 'BIDI-XFP-LR-27', rate: '10G', wave: 'Tx1270/Rx1330', source: 'DFB+PIN', tx: '-2~4', rx: '-14.4', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 76, mainType: 'XFP', subType: 'BIDI XFP', part: 'BIDI-XFP-LR-33', rate: '10G', wave: 'Tx1330/Rx1270', source: 'DFB+PIN', tx: '-2~4', rx: '-14.4', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 77, mainType: 'XFP', subType: 'BIDI XFP', part: 'BIDI-XFP-ER-27', rate: '10G', wave: 'Tx1270/Rx1330', source: 'DFB+PIN', tx: '1~5', rx: '-16', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 78, mainType: 'XFP', subType: 'BIDI XFP', part: 'BIDI-XFP-ER-33', rate: '10G', wave: 'Tx1330/Rx1270', source: 'DFB+PIN', tx: '1~5', rx: '-16', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 79, mainType: 'XFP', subType: 'BIDI XFP', part: 'BIDI-XFP-ER+-27', rate: '10G', wave: 'Tx1270/Rx1330', source: 'DFB+APD', tx: '1~5', rx: '-21', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '60km' },
  { id: 80, mainType: 'XFP', subType: 'BIDI XFP', part: 'BIDI-XFP-ER+-33', rate: '10G', wave: 'Tx1330/Rx1270', source: 'DFB+APD', tx: '1~5', rx: '-21', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '60km' },
  { id: 81, mainType: 'XFP', subType: 'BIDI XFP', part: 'BIDI-XFP-ZR-49', rate: '10G', wave: 'Tx1490/Rx1550', source: 'EML+APD', tx: '0~5', rx: '-24', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 82, mainType: 'XFP', subType: 'BIDI XFP', part: 'BIDI-XFP-ZR-55', rate: '10G', wave: 'Tx1550/Rx1490', source: 'EML+APD', tx: '0~5', rx: '-24', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 83, mainType: 'XFP', subType: 'CWDM XFP', part: 'CWDM-XFP-ER-XX', rate: '10G', wave: '1270~1610', source: 'EML+PIN', tx: '-2~4', rx: '-16.5', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 84, mainType: 'XFP', subType: 'CWDM XFP', part: 'CWDM-XFP-ZR-XX', rate: '10G', wave: '1470~1610', source: 'EML+APD', tx: '0~5', rx: '-24', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 85, mainType: 'XFP', subType: 'DWDM XFP', part: 'DWDM-XFP-ER-XX', rate: '10G', wave: 'DWDM', source: 'EML+PIN', tx: '-2~4', rx: '-15.8', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 86, mainType: 'XFP', subType: 'DWDM XFP', part: 'DWDM-XFP-ZR-XX', rate: '10G', wave: 'DWDM', source: 'EML+APD', tx: '-2~4', rx: '-24', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 87, mainType: 'XFP', subType: 'DWDM XFP', part: 'DWDM-XFP-ZR-Tu', rate: '10G', wave: 'Tunable', source: 'EML+APD', tx: '1~5', rx: '-25', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 88, mainType: 'SFP+', subType: '10G SFP+', part: '6C-SFP+-SR', rate: '10G', wave: '850', source: 'VCSEL/PIN', tx: '-6.5~-0.5', rx: '-11.1', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '300m' },
  { id: 89, mainType: 'SFP+', subType: '10G SFP+', part: '6C-SFP+-IR', rate: '10G', wave: '1310', source: 'DFB/PIN', tx: '-6.5~-0.5', rx: '-14.4', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '2km' },
  { id: 90, mainType: 'SFP+', subType: '10G SFP+', part: '6C-SFP+-LR', rate: '10G', wave: '1310', source: 'DFB/PIN', tx: '-6.5~-0.5', rx: '-14.4', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 91, mainType: 'SFP+', subType: '10G SFP+', part: '6C-SFP+-LH', rate: '10G', wave: '1310', source: 'DFB/PIN', tx: '-6.5~-0.5', rx: '-14.4', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 92, mainType: 'SFP+', subType: '10G SFP+', part: '6C-SFP+-ER', rate: '10G', wave: '1550', source: 'DFB/PIN', tx: '-2~4', rx: '-15.8', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 93, mainType: 'SFP+', subType: '10G SFP+', part: '6C-SFP+-ZR', rate: '10G', wave: '1550', source: 'EML/APD', tx: '0~5', rx: '-24', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 94, mainType: 'SFP+', subType: '10G SFP+', part: '6C-SFP+-ZR+', rate: '10G', wave: '1550', source: 'EML/APD', tx: '1~5', rx: '-25', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '100km' },
  { id: 95, mainType: 'SFP+', subType: 'BIDI SFP+', part: 'BIDI-SFP+-LR-27', rate: '10G', wave: 'Tx1270/Rx1330', source: 'DFB/PIN', tx: '-5~0', rx: '-14', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 96, mainType: 'SFP+', subType: 'BIDI SFP+', part: 'BIDI-SFP+-LR-33', rate: '10G', wave: 'Tx1330/Rx1270', source: 'DFB/PIN', tx: '-5~0', rx: '-14', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 97, mainType: 'SFP+', subType: 'BIDI SFP+', part: 'BIDI-SFP+-ER-27', rate: '10G', wave: 'Tx1270/Rx1330', source: 'DFB/PIN', tx: '1~5', rx: '-15', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 98, mainType: 'SFP+', subType: 'BIDI SFP+', part: 'BIDI-SFP+-ER-33', rate: '10G', wave: 'Tx1330/Rx1270', source: 'DFB/PIN', tx: '1~5', rx: '-15', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 99, mainType: 'SFP+', subType: 'BIDI SFP+', part: 'BIDI-SFP+-ER+-27', rate: '10G', wave: 'Tx1270/Rx1330', source: 'DFB/APD', tx: '1~+5', rx: '-21', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '60km' },
  { id: 100, mainType: 'SFP+', subType: 'BIDI SFP+', part: 'BIDI-SFP+-ER+-33', rate: '10G', wave: 'Tx1330/Rx1270', source: 'DFB/APD', tx: '1~+5', rx: '-21', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '60km' },
  { id: 101, mainType: 'SFP+', subType: 'BIDI SFP+', part: 'BIDI-SFP+-ZR-49', rate: '10G', wave: 'Tx1490/Rx1550', source: 'EML/APD', tx: '0~+5', rx: '-24', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 102, mainType: 'SFP+', subType: 'BIDI SFP+', part: 'BIDI-SFP+-ZR-55', rate: '10G', wave: 'Tx1550/Rx1490', source: 'EML/APD', tx: '0~+5', rx: '-24', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 103, mainType: 'SFP+', subType: 'CWDM SFP+', part: 'CWDM-SFP+-LH-XX', rate: '10G', wave: '1270~1610', source: 'DFB+PIN', tx: '-5~0', rx: '-15', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '20km' },
  { id: 104, mainType: 'SFP+', subType: 'CWDM SFP+', part: 'CWDM-SFP+-ER-XX', rate: '10G', wave: '1470~1610', source: 'EML+PIN', tx: '-2~4', rx: '-15.8', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 105, mainType: 'SFP+', subType: 'CWDM SFP+', part: 'CWDM-SFP+-ZR-XX', rate: '10G', wave: '1470~1610', source: 'EML+APD', tx: '0~5', rx: '-24', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 106, mainType: 'SFP+', subType: 'DWDM SFP+', part: 'DWDM-SFP+-ER-XX', rate: '10G', wave: 'CH', source: 'EML+PIN', tx: '-2~4', rx: '-15.8', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 107, mainType: 'SFP+', subType: 'DWDM SFP+', part: 'DWDM-SFP+-ZR-XX', rate: '10G', wave: 'CH', source: 'EML+APD', tx: '0~5', rx: '-24', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 108, mainType: 'SFP+', subType: 'DWDM SFP+', part: 'DWDM-SFP+-ZR-Tu', rate: '10G', wave: 'CH', source: 'EML+APD', tx: '0~5', rx: '-24', temp: '-5°C~+70°C', conn: 'LC', ddm: 'with', reach: '80km' },
  { id: 109, mainType: 'SFP+', subType: '16G SFP', part: '6C-SFP+-16G-SR', rate: '16G', wave: '850', source: 'VCSEL+PIN', tx: '-8~0', rx: '-14', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '300m' },
  { id: 110, mainType: 'SFP+', subType: '16G SFP', part: '6C-SFP+-16G-LR', rate: '16G', wave: '1310', source: 'DFB+PIN', tx: '-5~0', rx: '-14', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 111, mainType: 'SFP+', subType: '16G SFP', part: '6C-SFP+-16G-ER', rate: '16G', wave: '1310', source: 'DFB+PIN', tx: '-2~4', rx: '-16', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '30km' },
  { id: 112, mainType: 'QSFP28/QSFP+', subType: 'QSFP28', part: '6C-QSFP28-SR4', rate: '100G', wave: '850', source: 'VCSEL/PIN', tx: '-8.4~+2.4', rx: '-10.3', temp: '0°C~+70°C', conn: 'MPO', ddm: 'with', reach: '100m' },
  { id: 113, mainType: 'QSFP28/QSFP+', subType: 'QSFP28', part: '6C-QSFP28-SR4-CPRI', rate: '100G', wave: '850', source: 'VCSEL/PIN', tx: '-8.4~+2.4', rx: '-10.3', temp: '0°C~+70°C', conn: 'MPO', ddm: 'with', reach: '100m' },
  { id: 114, mainType: 'QSFP28/QSFP+', subType: 'QSFP28', part: '6C-QSFP28-FR4', rate: '100G', wave: '1271~1331', source: 'DFB/PIN', tx: '-6.5~2.5', rx: '-11.5', temp: '0°C~+70°C', conn: '2xLC', ddm: 'with', reach: '2km' },
  { id: 115, mainType: 'QSFP28/QSFP+', subType: 'QSFP28', part: '6C-QSFP28-CWDM-LR4', rate: '100G', wave: '1271~1331', source: 'DFB/PIN', tx: '-4.3~+4.5', rx: '-13', temp: '0°C~+70°C', conn: '2xLC', ddm: 'with', reach: '10km' },
  { id: 116, mainType: 'QSFP28/QSFP+', subType: 'QSFP28', part: '6C-QSFP28-LR4', rate: '100G', wave: '1295~1310', source: 'DFB/PIN', tx: '-4.3~+4.5', rx: '-10.6', temp: '0°C~+70°C', conn: '2xLC', ddm: 'with', reach: '10km' },
  { id: 117, mainType: 'QSFP28/QSFP+', subType: 'QSFP28', part: '6C-QSFP28-ER4', rate: '100G', wave: '1295~1310', source: 'EML/PIN', tx: '-2.5~+6.5', rx: '-16.65', temp: '0°C~+70°C', conn: '2xLC', ddm: 'with', reach: '30km' },
  { id: 118, mainType: 'QSFP28/QSFP+', subType: 'QSFP+', part: '6C-QSFP+-SR4', rate: '40G', wave: '850', source: 'VCSEL/PIN', tx: '-7~+1', rx: '-9.5', temp: '0°C~+70°C', conn: 'MPO/MTP', ddm: 'with', reach: '300m' },
  { id: 119, mainType: 'QSFP28/QSFP+', subType: 'QSFP+', part: '6C-QSFP+-LR4', rate: '40G', wave: 'CWDM', source: 'DFB/PIN', tx: '-7~+2.3', rx: '-11.5', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 120, mainType: 'QSFP28/QSFP+', subType: 'QSFP+', part: '6C-QSFP+-ER4', rate: '40G', wave: 'CWDM', source: 'DFB/APD', tx: '-2.7~+4.5', rx: '-19', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 121, mainType: 'SFP28', subType: '25G SFP28', part: '6C-SFP28-SR', rate: '25G', wave: '850', source: 'VCSEL+PIN', tx: '-8.4~+2.4', rx: '-10.3', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '100m' },
  { id: 122, mainType: 'SFP28', subType: '25G SFP28', part: '6C-SFP28-LR', rate: '25G', wave: '1310', source: 'DFB/PIN', tx: '-7~+2', rx: '-11', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 123, mainType: 'SFP28', subType: '25G SFP28', part: '6C-SFP28-ER', rate: '25G', wave: '1310', source: 'EML/APD', tx: '-1.6~6', rx: '-19', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' },
  { id: 124, mainType: 'SFP28', subType: 'BIDI 25G', part: 'SFP28-BIDI-LR-33', rate: '25G', wave: 'Tx1330/Rx1270', source: 'DFB/PIN', tx: '-5~+2', rx: '-18', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 125, mainType: 'SFP28', subType: 'BIDI 25G', part: 'SFP28-BIDI-LR-27', rate: '25G', wave: 'Tx1270/Rx1330', source: 'DFB/PIN', tx: '-5~+2', rx: '-18', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 126, mainType: 'SFP28', subType: 'CWDM 25G', part: 'CWDM-SFP28-LR-XX', rate: '25G', wave: '1270-1370', source: 'DFB/PIN', tx: '-7~+2', rx: '-14', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '10km' },
  { id: 127, mainType: 'SFP28', subType: 'DWDM 25G', part: 'DWDM-SFP28-ER-XX', rate: '25G', wave: 'CH', source: 'EML/APD', tx: '-7~+2', rx: '-14', temp: '0°C~+70°C', conn: 'LC', ddm: 'with', reach: '40km' }
];

const DWDM_GRID = Array.from({ length: 45 }, (_, idx) => {
  const chNum = 17 + idx;
  const freqThz = +(190.0 + chNum * 0.1).toFixed(2);
  const waveNm = +(299792.458 / freqThz).toFixed(2);
  return { ch: `C${chNum}`, freq: `${freqThz.toFixed(2)} THz`, wave: `${waveNm.toFixed(2)} nm` };
});

const VENDOR_CLI_DATA = {
  cisco: `! Cisco IOS / IOS-XE / NX-OS Optical DDM Check\nshow interfaces Te1/0/1 transceiver detail\nshow hw-module subslot 0/0 transceiver 1 status\nshow interfaces Te1/0/1 counters errors`,
  huawei: `# Huawei VRP (S-Series Switch / NE Router / OLT)\ndisplay transceiver interface XGigabitEthernet 0/0/1 verbose\ndisplay transceiver diagnosis interface XGigabitEthernet 0/0/1\ndisplay interface XGigabitEthernet 0/0/1`,
  juniper: `# Juniper Junos (EX / QFX / MX Series)\nshow interfaces diagnostics optics xe-0/0/0\nshow chassis hardware detail\nshow interfaces xe-0/0/0 extensive`,
  mikrotik: `# MikroTik RouterOS (CRS / CCR SFP+)\n/interface ethernet monitor sfp-sfpplus1 once\n/interface ethernet print detail where name=sfp-sfpplus1`,
  zte_bdcom: `! ZTE / BDCOM GPON & EPON OLT Optical Diagnostics\nshow optical-module-info gpon-olt_1/1/1\nshow interface optical-module-info gei_1/1/1`
};

// Safe localStorage wrapper in case sandboxed iframe blocks storage access
function safeReadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeWriteStorage(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    return true;
  } catch (e) {
    return false;
  }
}

let customParts = safeReadStorage('optispec_v4_custom', []);
let catalog = [...customParts, ...BASE_TRANSCEIVERS];
let compareList = safeReadStorage('optispec_v4_compare', []);
let fieldLogs = safeReadStorage('optispec_v4_logs', []);
let activeCategory = 'ALL';
let currentTab = 'Lookup';
let activeDatasheetId = null;
let pendingFieldPhoto = null;
let activeVideoStream = null;
let barcodeTimer = null;
let lastScanNoMatch = null; // scanned part text that had no catalog match
let lastScanRawText = ''; // full OCR/barcode text from that scan, for spec prefill

function openNavDrawer() { document.getElementById('navDrawerOverlay').classList.remove('hidden'); }
function closeNavDrawer() { document.getElementById('navDrawerOverlay').classList.add('hidden'); }
function selectDrawerTab(tabName) { closeNavDrawer(); switchMainTab(tabName); }

function switchMainTab(tabName) {
  currentTab = tabName;
  const tabs = ['Lookup', 'Tools', 'Compare', 'FieldLog', 'Catalog'];
  const labels = { Lookup: 'Lookup', Tools: 'NOC Tools', Compare: 'Compare', FieldLog: 'Field Log', Catalog: 'Catalog' };
  tabs.forEach(t => {
    const sec = document.getElementById('tab' + t);
    if (sec) sec.classList.toggle('hidden', t !== tabName);
  });
  const pinnedBar = document.getElementById('pinnedLookupHeader');
  if (pinnedBar) pinnedBar.classList.toggle('hidden', tabName !== 'Lookup');
  const tagEl = document.getElementById('activeSectionHeaderTag');
  if (tagEl) tagEl.textContent = labels[tabName] || tabName;
  document.querySelectorAll('.nav-tab-btn').forEach(btn => {
    const isActive = btn.dataset.nav === tabName;
    btn.className = isActive
      ? 'nav-tab-btn w-full flex items-center justify-between px-3.5 py-3 rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/30 font-bold text-xs transition'
      : 'nav-tab-btn w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-slate-300 hover:bg-slate-900 border border-transparent font-semibold text-xs transition';
    const pill = btn.querySelector('.nav-active-pill');
    if (pill) pill.classList.toggle('hidden', !isActive);
  });
  document.getElementById('mainViewport').scrollTop = 0;
  if (tabName === 'Compare') renderCompareTable();
  if (tabName === 'FieldLog') renderSavedFieldLogs();
}

function updateHeaderAndNavCounts() {
  const totalEl = document.getElementById('liveModelCount');
  if (totalEl) totalEl.textContent = String(catalog.length);
  const cmpCount = compareList.length;
  const cmpBadge = document.getElementById('compareNavCount');
  const dot = document.getElementById('drawerTriggerDot');
  if (cmpBadge) {
    cmpBadge.textContent = String(cmpCount);
    cmpBadge.classList.toggle('hidden', cmpCount === 0);
  }
  if (dot) dot.classList.toggle('hidden', cmpCount === 0);
}

function computeLinkBudget(txStr, rxStr) {
  if (!txStr || !rxStr || txStr === '~' || rxStr === '~') return null;
  if (/[A-Za-z]/.test(txStr) || /[A-Za-z]/.test(rxStr)) return null; // copper PHY (IEEE/W) — no optical budget
  const txNums = String(txStr).match(/-?\d+(\.\d+)?/g);
  const rxNums = String(rxStr).match(/-?\d+(\.\d+)?/g);
  if (!txNums || !rxNums) return null;
  const txMin = parseFloat(txNums[0]);
  const txMax = txNums.length > 1 ? parseFloat(txNums[1]) : txMin;
  const rxSens = parseFloat(rxNums[0]);
  if (isNaN(txMin) || isNaN(rxSens)) return null;
  return { txMin, txMax, rxSens, budget: +(txMin - rxSens).toFixed(2) };
}

function findBidiOppositePair(item) {
  const rules = [['AD', 'BD'], ['AID', 'BID'], ['ASD', 'BSD'], ['-27', '-33'], ['-49', '-55'], ['1314', '1413'], ['1315', '1513']];
  for (const [a, b] of rules) {
    if (item.part.endsWith(a)) {
      const match = catalog.find(m => m.part === item.part.slice(0, -a.length) + b);
      if (match) return match;
    }
    if (item.part.endsWith(b)) {
      const match = catalog.find(m => m.part === item.part.slice(0, -b.length) + a);
      if (match) return match;
    }
  }
  return null;
}

function normalizeSearchToken(tok) {
  const t = tok.toLowerCase();
  if (/^\d+k$/.test(t)) return t + 'm';
  if (t === 'ind' || t === 'industrial') return '-40';
  if (t === 'copper' || t === 'cu') return 'rj45';
  return t;
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function highlightTokens(text, tokens) {
  let safe = escapeHtml(text);
  if (!tokens || tokens.length === 0) return safe;
  const sorted = [...new Set(tokens.filter(t => t.length >= 1))].sort((a, b) => b.length - a.length);
  if (sorted.length === 0) return safe;
  const pattern = sorted.map(tok => tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  return safe.replace(new RegExp(`(${pattern})`, 'ig'), '<mark class="bg-sky-400/30 text-sky-200 rounded px-0.5">$1</mark>');
}

function setCategoryChip(cat) {
  activeCategory = cat;
  document.querySelectorAll('.cat-chip').forEach(btn => {
    const isAct = btn.dataset.cat === cat;
    btn.className = isAct
      ? 'cat-chip shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold bg-sky-500 text-slate-950 transition'
      : 'cat-chip shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700/80 transition';
  });
  renderLookupCards();
}

function clearLookupSearch() {
  lastScanNoMatch = null; lastScanRawText = '';
  document.getElementById('lookupSearchInput').value = '';
  document.getElementById('lookupClearBtn').classList.add('hidden');
  renderLookupCards();
}

function resetLookupFilters() {
  document.getElementById('lookupColumnSelect').value = 'ALL';
  clearLookupSearch();
  setCategoryChip('ALL');
}

function renderLookupCards() {
  const rawQuery = document.getElementById('lookupSearchInput').value.trim();
  const targetCol = document.getElementById('lookupColumnSelect').value;
  document.getElementById('lookupClearBtn').classList.toggle('hidden', rawQuery.length === 0);

  const normTokens = rawQuery.split(/\s+/).filter(Boolean).map(normalizeSearchToken);
  const filtered = catalog.filter(item => {
    if (activeCategory !== 'ALL' && item.mainType !== activeCategory) return false;
    if (normTokens.length === 0) return true;
    let haystack = '';
    if (targetCol === 'ALL') haystack = `${item.mainType} ${item.subType} ${item.part} ${item.rate} ${item.wave} ${item.source} ${item.tx} ${item.rx} ${item.temp} ${item.conn} ${item.ddm} ${item.reach}`.toLowerCase();
    else if (targetCol === 'type') haystack = `${item.mainType} ${item.subType}`.toLowerCase();
    else haystack = String(item[targetCol] || '').toLowerCase();
    return normTokens.every(tok => haystack.includes(tok));
  });

  const summaryEl = document.getElementById('lookupSummaryText');
  if (summaryEl) summaryEl.textContent = `Showing ${filtered.length} of ${catalog.length} transceivers${targetCol !== 'ALL' ? ` (Column: ${targetCol.toUpperCase()})` : ''}`;
  const resetBtn = document.getElementById('lookupResetBtn');
  if (resetBtn) resetBtn.classList.toggle('hidden', rawQuery === '' && activeCategory === 'ALL' && targetCol === 'ALL');

  const listEl = document.getElementById('transceiverCardsList');
  if (filtered.length === 0) {
    const fromScan = lastScanNoMatch && rawQuery.toUpperCase() === lastScanNoMatch.toUpperCase();
    const heading = fromScan ? 'Not in Catalog' : 'No Matching Transceivers';
    const sub = fromScan
      ? `Scanned part <span class="font-mono font-bold text-amber-300">${escapeHtml(lastScanNoMatch)}</span> is not in the catalog yet. Add it once and it will be saved on this device.`
      : 'Try searching across All 11 Columns, reset filters, or add this part to the catalog.';
    const addLabel = rawQuery ? `+ Add This Part` : '+ Add a Part';
    listEl.innerHTML = `<div class="bg-noc-800 border ${fromScan ? 'border-amber-500/40' : 'border-slate-800'} rounded-2xl p-8 text-center space-y-2"><p class="text-sm font-bold text-white">${heading}</p><p class="text-xs text-slate-400">${sub}</p><div class="flex flex-wrap items-center justify-center gap-2 pt-2"><button onclick="addPartFromSearch()" class="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-slate-950 font-extrabold text-xs transition">${addLabel}</button><button onclick="resetLookupFilters()" class="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-extrabold text-xs transition">Reset Filters</button></div></div>`;
    return;
  }

  listEl.innerHTML = filtered.map(item => {
    const isCompared = compareList.includes(item.id);
    return `
      <article class="bg-noc-800 hover:bg-noc-750/90 border border-slate-800 rounded-2xl p-3.5 space-y-2.5 transition shadow-sm">
        <div onclick="openDatasheetModal(${item.id})" class="cursor-pointer space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-300 border border-rose-500/30">${highlightTokens(item.mainType, normTokens)}</span>
                <span class="text-[11px] font-medium text-slate-400 truncate">${highlightTokens(item.subType, normTokens)}</span>
              </div>
              <h3 class="text-base font-mono font-extrabold text-white tracking-tight mt-1">${highlightTokens(item.part, normTokens)}</h3>
            </div>
            <span class="shrink-0 font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">${highlightTokens(item.reach, normTokens)}</span>
          </div>
          <div class="grid grid-cols-5 gap-1.5 pt-2 border-t border-slate-800/90 text-[11px]">
            <div><span class="block text-[9px] font-bold uppercase text-slate-500">Rate</span><span class="font-mono font-bold text-white">${highlightTokens(item.rate, normTokens)}</span></div>
            <div><span class="block text-[9px] font-bold uppercase text-slate-500">Wave(nm)</span><span class="font-mono font-bold text-sky-400 break-all">${highlightTokens(item.wave, normTokens)}</span></div>
            <div><span class="block text-[9px] font-bold uppercase text-slate-500">Source</span><span class="font-mono font-semibold text-amber-300 break-all">${highlightTokens(item.source, normTokens)}</span></div>
            <div><span class="block text-[9px] font-bold uppercase text-slate-500">TX(dBm)</span><span class="font-mono font-bold text-slate-200">${highlightTokens(item.tx, normTokens)}</span></div>
            <div class="text-right"><span class="block text-[9px] font-bold uppercase text-slate-500">RX(dBm)</span><span class="font-mono font-bold text-slate-200">${highlightTokens(item.rx, normTokens)}</span></div>
          </div>
          <div class="grid grid-cols-3 gap-1.5 pt-1.5 border-t border-slate-800/60 text-[11px]">
            <div><span class="block text-[9px] font-bold uppercase text-slate-500">Temperature</span><span class="font-mono font-semibold text-slate-300">${highlightTokens(item.temp, normTokens)}</span></div>
            <div class="text-center"><span class="block text-[9px] font-bold uppercase text-slate-500">Connector</span><span class="inline-block font-mono font-bold text-indigo-300 bg-indigo-500/15 border border-indigo-500/30 px-2 py-0.5 rounded">${highlightTokens(item.conn, normTokens)}</span></div>
            <div class="text-right"><span class="block text-[9px] font-bold uppercase text-slate-500">DDM</span><span class="inline-block font-mono font-semibold text-slate-300 bg-slate-900 border border-slate-700 px-2 py-0.5 rounded">${highlightTokens(item.ddm, normTokens)}</span></div>
          </div>
        </div>
        <div class="grid grid-cols-3 gap-1.5 pt-1">
          <button onclick="openDatasheetModal(${item.id})" class="py-1.5 px-2 rounded-xl bg-slate-900 hover:bg-slate-700 border border-slate-700/80 text-white font-bold text-xs transition">Specs</button>
          <button onclick="toggleCompareModule(${item.id})" class="py-1.5 px-2 rounded-xl ${isCompared ? 'bg-sky-500/20 text-sky-300 border-sky-500/50' : 'bg-slate-900 hover:bg-slate-700 text-slate-300 border-slate-700/80'} border font-bold text-xs transition">${isCompared ? '✓ Compared' : '+ Compare'}</button>
          <button onclick="launchLossCalcFor(${item.id})" class="py-1.5 px-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-400 font-bold text-xs transition">Loss Calc</button>
        </div>
      </article>
    `;
  }).join('');
}

function openDatasheetModal(id) {
  const item = catalog.find(m => m.id === id);
  if (!item) return;
  activeDatasheetId = item.id;
  document.getElementById('dsTypeBadges').innerHTML = `<span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">${escapeHtml(item.mainType)}</span><span class="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">${escapeHtml(item.subType)}</span>`;
  document.getElementById('dsPartTitle').textContent = item.part;
  const budget = computeLinkBudget(item.tx, item.rx);
  if (budget) {
    document.getElementById('dsBudgetFormula').textContent = `TX Min (${budget.txMin} dBm) − RX Sens (${budget.rxSens} dBm)`;
    document.getElementById('dsBudgetValue').textContent = `${budget.budget} dB`;
  } else {
    document.getElementById('dsBudgetFormula').textContent = `${item.wave} • ${item.tx}`;
    document.getElementById('dsBudgetValue').textContent = 'Copper';
  }
  const fields = [['Data Rate', item.rate], ['Wavelength / Medium', item.wave], ['Laser / PHY Source', item.source], ['TX Power / Std', item.tx], ['RX Sensitivity / Power', item.rx], ['Operating Temp', item.temp], ['Connector Type', item.conn], ['DDM / DOM Support', item.ddm], ['Max Reach', item.reach], ['MSA Compliance', item.mainType.startsWith('QSFP') ? 'SFF-8636 / IEEE' : item.mainType === 'XFP' ? 'INF-8077 / IEEE' : 'SFF-8472 / IEEE']];
  document.getElementById('dsSpecsGrid').innerHTML = fields.map(([k, v]) => `<div class="bg-noc-900 border border-slate-800 rounded-xl p-2.5"><span class="block text-[10px] font-bold uppercase text-slate-500">${escapeHtml(k)}</span><span class="font-mono text-xs font-extrabold text-white mt-0.5 block">${escapeHtml(v)}</span></div>`).join('');
  const mate = findBidiOppositePair(item);
  const bidiSec = document.getElementById('dsBidiPairSection');
  if (mate) {
    bidiSec.classList.remove('hidden');
    document.getElementById('dsBidiPairCard').innerHTML = `<div onclick="openDatasheetModal(${mate.id})" class="p-3 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 flex items-center justify-between cursor-pointer transition"><div><span class="font-mono text-xs font-extrabold text-sky-300 block">${escapeHtml(mate.part)}</span><span class="text-[11px] font-mono text-slate-400">${escapeHtml(mate.wave)} • ${escapeHtml(mate.reach)}</span></div><span class="text-xs font-bold text-sky-400">Open →</span></div>`;
  } else {
    bidiSec.classList.add('hidden');
  }
  document.getElementById('datasheetModal').classList.remove('hidden');
}

function closeDatasheetModal() { document.getElementById('datasheetModal').classList.add('hidden'); }
function dsSendToCompare() { if (activeDatasheetId !== null) { closeDatasheetModal(); toggleCompareModule(activeDatasheetId); switchMainTab('Compare'); } }
function dsSendToLossCalc() { if (activeDatasheetId !== null) { const id = activeDatasheetId; closeDatasheetModal(); launchLossCalcFor(id); } }
function dsCopySpecText() {
  const item = catalog.find(m => m.id === activeDatasheetId);
  if (!item) return;
  copyToClipboard(`${item.part} | ${item.mainType} (${item.subType}) | Rate: ${item.rate} | Wave: ${item.wave} | Source: ${item.source} | TX: ${item.tx} | RX: ${item.rx} | Temp: ${item.temp} | Conn: ${item.conn} | DDM: ${item.ddm} | Reach: ${item.reach}`);
  showAppToast(`Copied ${item.part} datasheet`);
}

function ipToLong(ipStr) {
  const parts = ipStr.trim().split('.');
  if (parts.length !== 4) return null;
  let res = 0;
  for (let i = 0; i < 4; i++) {
    if (!/^\d+$/.test(parts[i])) return null;
    const octet = Number(parts[i]);
    if (octet < 0 || octet > 255) return null;
    res = (res * 256) + octet;
  }
  return res >>> 0;
}

function longToIp(num) { return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join('.'); }

function onSubnetIpInput() {
  const raw = document.getElementById('subIpInput').value.trim();
  if (raw.includes('/')) {
    const parsed = parseInt(raw.split('/')[1], 10);
    if (!isNaN(parsed) && parsed >= 0 && parsed <= 32) {
      document.getElementById('subCidrCustomInput').value = String(parsed);
      syncPresetDropdownFromCidr(parsed);
    }
  }
  calculateSubnetAndVlan();
}

function onCidrPresetChange() {
  const val = document.getElementById('subCidrSelect').value;
  if (val !== 'custom') {
    document.getElementById('subCidrCustomInput').value = val;
    calculateSubnetAndVlan();
  }
}

function onCustomCidrInput() {
  const customEl = document.getElementById('subCidrCustomInput');
  if (customEl.value === '') return;
  let val = parseInt(customEl.value, 10);
  if (isNaN(val)) return;
  if (val < 0) val = 0;
  if (val > 32) val = 32;
  syncPresetDropdownFromCidr(val);
  calculateSubnetAndVlan();
}

function syncPresetDropdownFromCidr(cidrVal) {
  const sel = document.getElementById('subCidrSelect');
  const presetValues = ['24', '25', '26', '27', '28', '29', '30', '31', '32'];
  sel.value = presetValues.includes(String(cidrVal)) ? String(cidrVal) : 'custom';
}

function calculateSubnetAndVlan() {
  const rawIpField = document.getElementById('subIpInput').value.trim();
  const ipOnlyStr = rawIpField.includes('/') ? rawIpField.split('/')[0] : rawIpField;
  const customVal = parseInt(document.getElementById('subCidrCustomInput').value, 10);
  const selectVal = document.getElementById('subCidrSelect').value;
  const cidr = !isNaN(customVal) ? Math.min(32, Math.max(0, customVal)) : (selectVal !== 'custom' ? parseInt(selectVal, 10) : 30);
  const vlanNum = parseInt(document.getElementById('subVlanInput').value, 10);
  const vlanValid = !isNaN(vlanNum) && vlanNum >= 1 && vlanNum <= 4094;
  const vlan = vlanValid ? String(vlanNum) : '100';
  const desc = (document.getElementById('subDescInput').value || 'P2P_LINK').trim().replace(/\s+/g, '_') || 'P2P_LINK';
  const ipLong = ipToLong(ipOnlyStr);
  if (ipLong === null) {
    document.getElementById('resNetId').textContent = 'Invalid IPv4';
    ['resNetMask', 'resWildcard', 'resBroadcast', 'resHostRange'].forEach(id => document.getElementById(id).textContent = '—');
    document.getElementById('sviConfigPreview').textContent = '! Enter a valid IPv4 address (e.g. 10.254.10.1)';
    return;
  }
  const maskLong = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0;
  const wildcardLong = (~maskLong) >>> 0;
  const netLong = (ipLong & maskLong) >>> 0;
  const bcastLong = (netLong | wildcardLong) >>> 0;
  const netIp = longToIp(netLong);
  const maskIp = longToIp(maskLong);
  const wildcardIp = longToIp(wildcardLong);
  const bcastIp = longToIp(bcastLong);
  let hostRangeStr = '';
  let routerIp = longToIp(ipLong);
  if (cidr === 32) { hostRangeStr = `${netIp} (1 Host)`; routerIp = netIp; }
  else if (cidr === 31) {
    const h1 = longToIp(netLong), h2 = longToIp(bcastLong);
    hostRangeStr = `${h1} – ${h2} (2 P2P RFC3021)`;
    routerIp = ipLong === netLong ? h1 : h2;
  } else if (cidr === 0) {
    hostRangeStr = `0.0.0.1 – 255.255.255.254 (4,294,967,294)`;
    routerIp = (ipLong === netLong || ipLong === bcastLong) ? '0.0.0.1' : longToIp(ipLong);
  } else {
    const firstHost = longToIp((netLong + 1) >>> 0);
    const lastHost = longToIp((bcastLong - 1) >>> 0);
    const usableCount = (Math.pow(2, 32 - cidr) - 2).toLocaleString();
    hostRangeStr = `${firstHost} – ${lastHost} (${usableCount})`;
    routerIp = (ipLong === netLong || ipLong === bcastLong) ? firstHost : longToIp(ipLong);
  }
  document.getElementById('resNetId').textContent = `${netIp}/${cidr}`;
  document.getElementById('resNetMask').textContent = maskIp;
  document.getElementById('resWildcard').textContent = wildcardIp;
  document.getElementById('resBroadcast').textContent = bcastIp;
  document.getElementById('resHostRange').textContent = hostRangeStr;
  document.getElementById('sviConfigPreview').textContent = (vlanValid ? '' : '! WARNING: VLAN ID must be 1-4094 — showing VLAN 100\n') + `vlan ${vlan}\n name ${desc}\n!\ninterface Vlan${vlan}\n description ${desc}\n ip address ${routerIp} ${maskIp}\n no shutdown`;
}

function copySviConfigSnippet() { copyToClipboard(document.getElementById('sviConfigPreview').textContent); showAppToast('Copied SVI CLI Config Snippet'); }
function renderVendorCli() { document.getElementById('vendorCliOutput').textContent = VENDOR_CLI_DATA[document.getElementById('cliVendorSelect').value] || ''; }
function copyVendorCliCommands() { copyToClipboard(document.getElementById('vendorCliOutput').textContent); showAppToast('Copied Vendor DDM CLI Commands'); }

function launchLossCalcFor(id) {
  switchMainTab('Tools');
  document.getElementById('lossModuleSelect').value = String(id);
  onLossModuleChange();
  document.getElementById('lossModuleSelect').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function onLossModuleChange() {
  const id = parseInt(document.getElementById('lossModuleSelect').value, 10);
  const item = catalog.find(m => m.id === id) || catalog[0];
  let rate = 0.22;
  if (item.wave.includes('850')) rate = 3.0;
  else if (item.wave.includes('1310') || item.wave.includes('1270') || item.wave.includes('1330')) rate = 0.35;
  else if (item.wave.includes('1490')) rate = 0.25;
  document.getElementById('lossAttenRateInput').value = rate.toFixed(2);
  calculateFiberLoss();
}

function calculateFiberLoss() {
  const id = parseInt(document.getElementById('lossModuleSelect').value, 10);
  const item = catalog.find(m => m.id === id) || catalog[0];
  const dist = Math.max(0, parseFloat(document.getElementById('lossDistInput').value) || 0);
  const rate = Math.max(0, parseFloat(document.getElementById('lossAttenRateInput').value) || 0);
  const splices = Math.max(0, parseInt(document.getElementById('lossSplicesInput').value, 10) || 0);
  const conns = Math.max(0, parseInt(document.getElementById('lossConnsInput').value, 10) || 0);
  const totalAtten = +(dist * rate + splices * 0.1 + conns * 0.3).toFixed(2);
  document.getElementById('lossTotalVal').textContent = `${totalAtten} dB`;
  const budget = computeLinkBudget(item.tx, item.rx);
  const box = document.getElementById('lossDiagnosticBox');
  const verdict = document.getElementById('lossVerdictBanner');
  if (!budget) {
    document.getElementById('lossExpectedRxVal').textContent = `${item.wave} (${item.tx})`;
    box.className = 'bg-noc-900 border border-slate-700 rounded-xl p-3 space-y-2';
    verdict.className = 'p-2.5 rounded-lg bg-slate-800 text-xs font-bold text-slate-300';
    verdict.textContent = `Electrical RJ45 Copper interface (${item.reach} max ${item.wave}, ${item.rx} power). Optical attenuation does not apply.`;
    return;
  }
  const rxMin = +(budget.txMin - totalAtten).toFixed(2);
  const rxMax = +(budget.txMax - totalAtten).toFixed(2);
  document.getElementById('lossExpectedRxVal').textContent = `${rxMin} to ${rxMax} dBm`;
  const isApd = item.source.toUpperCase().includes('APD');
  const overloadThreshold = isApd ? -5.0 : -1.0;
  if (rxMax > overloadThreshold) {
    const recDb = Math.max(5, Math.ceil((rxMax - (overloadThreshold - 3)) / 5) * 5);
    box.className = 'bg-noc-900 border border-rose-500 rounded-xl p-3 space-y-2';
    verdict.className = 'p-2.5 rounded-lg bg-rose-500/20 border border-rose-500/40 text-xs font-extrabold text-rose-300';
    verdict.textContent = `⚠️ RX OVERLOAD / BURN RISK: Max RX (${rxMax} dBm) exceeds ${isApd ? 'APD' : 'PIN'} limit (${overloadThreshold} dBm). Install a ${recDb} dB Attenuator on RX!`;
  } else if (rxMin < budget.rxSens) {
    const deficit = +(budget.rxSens - rxMin).toFixed(2);
    box.className = 'bg-noc-900 border border-rose-500 rounded-xl p-3 space-y-2';
    verdict.className = 'p-2.5 rounded-lg bg-rose-500/20 border border-rose-500/40 text-xs font-extrabold text-rose-300';
    verdict.textContent = `❌ LINK DOWN WARNING: Expected RX (${rxMin} dBm) is ${deficit} dB below sensitivity (${budget.rxSens} dBm). Use longer-reach ER/ZR optics.`;
  } else {
    const margin = +(rxMin - budget.rxSens).toFixed(2);
    box.className = 'bg-noc-900 border border-emerald-500/50 rounded-xl p-3 space-y-2';
    verdict.className = 'p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-xs font-bold text-emerald-300';
    verdict.textContent = `✅ OPTIMAL LINK: +${margin} dB margin above sensitivity (${budget.rxSens} dBm). No attenuator required.`;
  }
}

function renderDwdmTable() {
  const q = document.getElementById('dwdmFilterInput').value.trim().toLowerCase();
  const rows = DWDM_GRID.filter(r => !q || r.ch.toLowerCase().includes(q) || r.freq.toLowerCase().includes(q) || r.wave.toLowerCase().includes(q));
  document.getElementById('dwdmTableRows').innerHTML = rows.map(r => `<div onclick="copyToClipboard('${r.ch} — ${r.wave} (${r.freq})'); showAppToast('Copied ${r.ch}: ${r.wave}')" class="grid grid-cols-3 px-3 py-2 text-xs font-mono hover:bg-slate-800/80 cursor-pointer transition"><span class="font-extrabold text-sky-400">${r.ch}</span><span class="text-slate-300">${r.freq}</span><span class="text-right font-bold text-emerald-400">${r.wave}</span></div>`).join('');
}

function toggleCompareModule(id) {
  if (compareList.includes(id)) { compareList = compareList.filter(x => x !== id); showAppToast('Removed from Compare'); }
  else { if (compareList.length >= 3) compareList.shift(); compareList.push(id); showAppToast('Added to Compare'); }
  safeWriteStorage('optispec_v4_compare', compareList);
  updateHeaderAndNavCounts(); renderLookupCards(); if (currentTab === 'Compare') renderCompareTable();
}

function addFromComparePicker() {
  const id = parseInt(document.getElementById('comparePickerSelect').value, 10);
  if (!compareList.includes(id)) toggleCompareModule(id);
  else showAppToast('Already in Compare table');
}

function clearCompareModules() {
  compareList = []; safeWriteStorage('optispec_v4_compare', compareList);
  updateHeaderAndNavCounts(); renderLookupCards(); renderCompareTable();
}

function renderCompareTable() {
  const wrapper = document.getElementById('compareTableWrapper');
  const items = compareList.map(id => catalog.find(m => m.id === id)).filter(Boolean);
  if (items.length === 0) {
    wrapper.innerHTML = `<div class="bg-noc-800 border border-slate-800 rounded-2xl p-8 text-center space-y-2"><p class="text-sm font-bold text-white">Compare List is Empty</p><p class="text-xs text-slate-400">Select up to 3 modules above or tap "+ Compare" on any transceiver card.</p></div>`;
    return;
  }
  const specRows = [
    { label: 'Category', fn: m => m.mainType }, { label: 'Sub-Series', fn: m => m.subType }, { label: 'Data Rate', fn: m => m.rate, bold: true },
    { label: 'Wave / Medium', fn: m => m.wave, mono: true }, { label: 'Source / PHY', fn: m => m.source }, { label: 'TX / Std', fn: m => m.tx, mono: true },
    { label: 'RX / Power', fn: m => m.rx, mono: true }, { label: 'Link Budget', fn: m => { const b = computeLinkBudget(m.tx, m.rx); return b ? `${b.budget} dB` : 'Electrical'; }, bold: true, cls: 'text-sky-400' },
    { label: 'Max Reach', fn: m => m.reach, bold: true, cls: 'text-emerald-400' }, { label: 'Temp Range', fn: m => m.temp }, { label: 'Connector', fn: m => m.conn }, { label: 'DDM', fn: m => m.ddm }
  ];
  wrapper.innerHTML = `<div class="bg-noc-800 border border-slate-800 rounded-2xl overflow-x-auto shadow-sm"><table class="w-full text-left border-collapse"><thead><tr class="bg-slate-950 border-b border-slate-800"><th class="p-2.5 text-[10px] font-bold uppercase text-slate-400 w-24">Parameter</th>${items.map(m => `<th class="p-2.5 min-w-[125px] border-l border-slate-800 align-top"><div class="flex items-start justify-between gap-1"><span class="font-mono text-xs font-extrabold text-sky-400 break-all">${escapeHtml(m.part)}</span><button onclick="toggleCompareModule(${m.id})" class="text-slate-400 hover:text-rose-400 text-xs px-1">✕</button></div></th>`).join('')}</tr></thead><tbody class="divide-y divide-slate-800/80 text-xs">${specRows.map(r => `<tr><td class="p-2.5 text-[11px] font-semibold text-slate-400 bg-slate-900/50">${r.label}</td>${items.map(m => `<td class="p-2.5 border-l border-slate-800 ${r.mono ? 'font-mono' : ''} ${r.bold ? 'font-extrabold' : 'font-medium'} ${r.cls || 'text-white'}">${escapeHtml(r.fn(m))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function processFieldPhoto(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = Math.min(1, 480 / img.width);
      canvas.width = img.width * scale; canvas.height = img.height * scale;
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      pendingFieldPhoto = canvas.toDataURL('image/jpeg', 0.72);
      document.getElementById('fieldPhotoStatus').textContent = '✓ Port Photo Attached';
      showAppToast('Port photo ready');
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function savePopFieldLog(e) {
  e.preventDefault();
  const partId = parseInt(document.getElementById('fieldPartSelect').value, 10);
  const item = catalog.find(m => m.id === partId);
  const entry = {
    id: Date.now(), time: new Date().toLocaleString(), pop: document.getElementById('fieldPopName').value.trim(),
    port: document.getElementById('fieldPortName').value.trim(), part: item ? item.part : 'Unknown',
    rate: item ? item.rate : '', reach: item ? item.reach : '',
    serial: document.getElementById('fieldSerialInput').value.trim() || 'N/A',
    rx: document.getElementById('fieldRxInput').value.trim() || 'N/A', photo: pendingFieldPhoto
  };
  fieldLogs.unshift(entry);
  if (!safeWriteStorage('optispec_v4_logs', fieldLogs)) {
    showAppToast('Storage full — log kept for this session only. Export CSV / delete old logs.');
  }
  pendingFieldPhoto = null;
  document.getElementById('fieldPhotoStatus').textContent = '📷 Attach / Snap Port Photo';
  e.target.reset(); renderSavedFieldLogs(); showAppToast('Saved POP Port Log');
}

function deletePopFieldLog(id) {
  fieldLogs = fieldLogs.filter(l => l.id !== id);
  safeWriteStorage('optispec_v4_logs', fieldLogs);
  renderSavedFieldLogs(); showAppToast('Deleted log entry');
}

function renderSavedFieldLogs() {
  const container = document.getElementById('savedFieldLogsList');
  if (fieldLogs.length === 0) {
    container.innerHTML = `<div class="bg-noc-800 border border-slate-800 rounded-2xl p-7 text-center space-y-1"><p class="text-sm font-bold text-white">No POP Port Logs Saved</p><p class="text-xs text-slate-400">Fill out the form above to log installed modules, serial numbers, and RX readings.</p></div>`;
    return;
  }
  container.innerHTML = fieldLogs.map(log => `<div class="log-card bg-noc-800 border border-slate-800 rounded-2xl p-3.5 space-y-2"><div class="flex items-start justify-between gap-2"><div><div class="flex items-center gap-1.5 flex-wrap"><span class="text-[10px] font-extrabold uppercase bg-sky-500/20 text-sky-300 border border-sky-500/30 px-2 py-0.5 rounded">${escapeHtml(log.pop)}</span><span class="text-xs font-mono font-extrabold text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded">${escapeHtml(log.port)}</span></div><h4 class="text-sm font-mono font-extrabold text-white mt-1">${escapeHtml(log.part)} <span class="text-xs font-normal text-slate-400">(${escapeHtml(log.rate)} • ${escapeHtml(log.reach)})</span></h4></div><button onclick="deletePopFieldLog(${log.id})" class="no-print text-xs text-slate-400 hover:text-rose-400 px-2 py-1">Delete</button></div><div class="grid grid-cols-3 gap-2 bg-noc-900 border border-slate-800 rounded-xl p-2 text-[11px]"><div><span class="block text-[9px] uppercase text-slate-500 font-bold">Serial (S/N)</span><span class="font-mono font-bold text-slate-200">${escapeHtml(log.serial)}</span></div><div><span class="block text-[9px] uppercase text-slate-500 font-bold">Measured RX</span><span class="font-mono font-bold text-emerald-400">${escapeHtml(log.rx)} dBm</span></div><div class="text-right"><span class="block text-[9px] uppercase text-slate-500 font-bold">Logged</span><span class="text-slate-400">${escapeHtml(String(log.time).split(',')[0])}</span></div></div>${log.photo ? `<img src="${log.photo}" alt="Port Photo" class="w-full h-36 object-cover rounded-xl border border-slate-700" />` : ''}</div>`).join('');
}

function exportFieldLogsCsv() {
  if (fieldLogs.length === 0) { showAppToast('No logs to export'); return; }
  const headers = ['Timestamp', 'POP / Site', 'Switch / OLT Port', 'Part Number', 'Data Rate', 'Reach', 'Serial Number', 'Measured RX (dBm)'];
  const rows = fieldLogs.map(l => [l.time, l.pop, l.port, l.part, l.rate, l.reach, l.serial, l.rx].map(v => `"${String(v).replace(/"/g, '""')}"`).join(','));
  triggerDownload([headers.join(','), ...rows].join('\n'), 'text/csv;charset=utf-8;', 'OptiSpec_POP_Port_Logs.csv');
  showAppToast('Exported Field Logs CSV');
}

function printFieldLogsPdf() {
  if (fieldLogs.length === 0) { showAppToast('Add at least 1 log first'); return; }
  document.getElementById('printDateText').textContent = `Generated: ${new Date().toLocaleString()}`;
  window.print();
}

function downloadFullCatalog(format) {
  if (format === 'json') {
    triggerDownload(JSON.stringify(catalog, null, 2), 'application/json', 'OptiSpec_Pro_v4_Catalog.json');
    showAppToast('Downloaded JSON Catalog');
  } else {
    const headers = ['Type', 'Sub-Type', 'Part Number', 'Data Rate', 'Wavelength/Medium', 'Source/PHY', 'TX/Standard', 'RX/Power', 'Temperature', 'Connector', 'DDM', 'Reach'];
    const rows = catalog.map(m => [m.mainType, m.subType, m.part, m.rate, m.wave, m.source, m.tx, m.rx, m.temp, m.conn, m.ddm, m.reach].map(v => `"${String(v).replace(/"/g, '""')}"`).join(','));
    triggerDownload([headers.join(','), ...rows].join('\n'), 'text/csv;charset=utf-8;', 'OptiSpec_Pro_v4_Catalog.csv');
    showAppToast('Downloaded CSV Catalog');
  }
}

function openAddPartModal(prefillPart, rawText) {
  const form = document.querySelector('#addPartModal form');
  if (form) form.reset(); // never carry stale values from a previous open
  setAddPartHint('');
  document.getElementById('addPartModal').classList.remove('hidden');
  if (prefillPart) prefillAddPartForm(prefillPart, rawText);
}

function addPartFromSearch() {
  const q = (lastScanNoMatch || document.getElementById('lookupSearchInput').value || '').trim();
  openAddPartModal(q || null, lastScanNoMatch ? lastScanRawText : '');
}

function setAddPartHint(msg) {
  let hint = document.getElementById('addPartHint');
  if (!hint) {
    const form = document.querySelector('#addPartModal form');
    if (!form) return;
    hint = document.createElement('p');
    hint.id = 'addPartHint';
    hint.className = 'text-[11px] leading-snug text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-xl px-3 py-2';
    const btn = form.querySelector('button[type="submit"]');
    form.insertBefore(hint, btn);
  }
  hint.textContent = msg || '';
  hint.classList.toggle('hidden', !msg);
}

// Parse specs actually printed on a label (full OCR / barcode text).
// Only returns what is found — never invents values.
function parseSpecsFromLabelText(rawText) {
  const out = {};
  if (!rawText) return out;
  const t = String(rawText).toUpperCase().replace(/[–—]/g, '-').replace(/\s+/g, ' ');
  // Wavelength range, e.g. 1295-1310NM, 1271~1331
  let m = t.match(/\b(12\d{2}|13\d{2})\s*[-~]\s*(12\d{2}|13\d{2})\s*(NM)?\b/);
  if (m) out.wave = `${m[1]}~${m[2]}`;
  if (!out.wave) {
    m = t.match(/\b(850|1270|1271|1290|1291|1310|1311|1330|1331|1351|1490|1550|1577)\s*NM\b/)
      || t.match(/(?:^|[\s:;,\/])(850|1270|1290|1310|1330|1490|1550|1577)(?=$|[\s:;,\/])/);
    if (m) out.wave = m[1];
  }
  // Reach, e.g. 10KM, 40 KM, 300M, 2km
  m = t.match(/\b(\d+(?:\.\d+)?)\s*(KM|M)\b/);
  if (m) out.reach = m[2] === 'KM' ? `${m[1]}km` : `${m[1]}m`;
  // Data rate
  m = t.match(/\b(100|40|25|10|1)\s*G(?:BPS|BIT|E)?\b/);
  if (m) out.rate = `${m[1]}G`;
  // Connector
  m = t.match(/\b(2\s*X\s*LC|MPO\/MTP|MPO|MTP|RJ45|LC|SC)\b/);
  if (m) out.conn = m[1].replace(/\s+/g, '').replace('2XLC', '2xLC');
  // TX / RX power if printed, e.g. TX -4.3~+4.5 DBM, RX -10.6
  m = t.match(/\bTX\b[^0-9+\-]{0,6}([+-]?\d+(?:\.\d+)?)\s*[~-]\s*([+-]?\d+(?:\.\d+)?)/);
  if (m) out.tx = `${m[1]}~${m[2].startsWith('+') || m[2].startsWith('-') ? m[2] : '+' + m[2]}`;
  m = t.match(/\bRX\b[^0-9+\-]{0,6}([+-]?\d+(?:\.\d+)?)/);
  if (m) out.rx = m[1];
  return out;
}

// Prefill the + Part form from a scanned/searched part number, guessing
// category/rate/wavelength/reach from common naming (LR/SR/ER/ZR/LR4...).
// Guesses are only starting points — the user checks before saving.
function prefillAddPartForm(partText, rawText) {
  const form = document.querySelector('#addPartModal form');
  if (!form) return;
  const part = String(partText).trim().toUpperCase();
  const set = (name, val) => { const el = form.elements[name]; if (el && val) el.value = val; };
  set('part', part);
  let mainType = '', subType = '', rate = '', wave = '', reach = '', conn = '';
  if (part.includes('QSFP28')) { mainType = 'QSFP28/QSFP+'; subType = '100G QSFP28'; rate = '100G'; }
  else if (part.includes('QSFP')) { mainType = 'QSFP28/QSFP+'; subType = '40G QSFP+'; rate = '40G'; }
  else if (part.includes('SFP28')) { mainType = 'SFP28'; subType = '25G SFP28'; rate = '25G'; }
  else if (part.includes('SFP+')) { mainType = 'SFP+'; subType = '10G SFP+'; rate = '10G'; }
  else if (part.includes('XFP')) { mainType = 'XFP'; subType = '10G XFP'; rate = '10G'; }
  else if (part.includes('SFP')) { mainType = 'SFP'; subType = '1G SFP'; rate = '1G'; }
  // Rate token in the part number itself, e.g. QSFP28-100G, SFP-10G
  const rateTok = part.match(/(?:^|[-_])(100|40|25|10|1)G(?:[-_]|$)/);
  if (rateTok) rate = `${rateTok[1]}G`;
  // Type suffix inference (confident standards only)
  if (/CWDM4/.test(part)) { wave = '1271~1331'; reach = '2km'; conn = '2xLC'; }
  else if (/FR4/.test(part)) { wave = '1271~1331'; reach = '2km'; conn = '2xLC'; }
  else if (/LR4/.test(part)) { wave = '1295~1310'; reach = '10km'; conn = mainType.startsWith('QSFP') ? '2xLC' : 'LC'; }
  else if (/ER4/.test(part)) { wave = '1295~1310'; reach = '40km'; conn = mainType.startsWith('QSFP') ? '2xLC' : 'LC'; }
  else if (/SR4/.test(part)) { wave = '850'; reach = part.includes('QSFP28') ? '100m' : '300m'; conn = 'MPO'; }
  else if (/(^|[-_])ZR/.test(part)) { wave = '1550'; reach = '80km'; }
  else if (/(^|[-_])ER/.test(part)) { wave = '1550'; reach = '40km'; }
  else if (/(^|[-_])LR/.test(part)) { wave = '1310'; reach = '10km'; }
  else if (/(^|[-_])IR/.test(part)) { wave = '1310'; reach = '2km'; }
  else if (/(^|[-_])LH/.test(part)) { wave = '1310'; reach = '20km'; }
  else if (/(^|[-_])SR/.test(part)) { wave = '850'; reach = '300m'; }
  else if (/(^|[-_])BX/.test(part)) { wave = '1490/1310'; }
  // Reach token in part number, e.g. -10K, -40K, -80K, -300M (overrides suffix guess)
  const reachTok = part.match(/(?:^|[-_])(\d+(?:\.\d+)?)(KM|K|M)(?:[-_]|$)/);
  if (reachTok) reach = reachTok[2] === 'M' ? `${reachTok[1]}m` : `${reachTok[1]}km`;
  // Specs actually printed on the label win over naming guesses.
  const label = parseSpecsFromLabelText(rawText || '');
  if (label.wave) wave = label.wave;
  if (label.reach) reach = label.reach;
  if (label.rate) rate = label.rate;
  if (label.conn) conn = label.conn;
  set('mainType', mainType); set('subType', subType); set('rate', rate);
  set('wave', wave); set('reach', reach); set('conn', conn);
  // TX/RX only from the label — blank is better than a wrong default.
  set('tx', label.tx || ''); set('rx', label.rx || '');
  if (form.elements['tx'] && !label.tx) form.elements['tx'].value = '';
  if (form.elements['rx'] && !label.rx) form.elements['rx'].value = '';
  // Explain genuinely-unknown fields instead of leaving silent blanks.
  const missing = [];
  if (!wave) missing.push('wavelength');
  if (!reach) missing.push('reach');
  setAddPartHint(missing.length
    ? `Not found on the label: ${missing.join(' and ')}. Please fill from the datasheet — a bare part number like ${part} does not say it.`
    : '');
  const partInput = form.elements['part'];
  if (partInput) partInput.focus();
}
function closeAddPartModal() { document.getElementById('addPartModal').classList.add('hidden'); }

function saveNewCustomPart(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const item = {
    id: Date.now(), mainType: fd.get('mainType'), subType: fd.get('subType').trim(),
    part: fd.get('part').trim().toUpperCase(), rate: fd.get('rate').trim(), wave: fd.get('wave').trim(),
    source: 'DFB+PIN', tx: fd.get('tx').trim() || '~', rx: fd.get('rx').trim() || '~',
    temp: '0°C~+70°C', conn: fd.get('conn').trim() || 'LC', ddm: 'with', reach: fd.get('reach').trim()
  };
  if (catalog.some(m => m.part.toUpperCase() === item.part)) { showAppToast(`${item.part} already exists in catalog`); return; }
  customParts.unshift(item);
  safeWriteStorage('optispec_v4_custom', customParts);
  catalog = [...customParts, ...BASE_TRANSCEIVERS];
  syncSelectDropdowns(); updateHeaderAndNavCounts(); e.target.reset(); closeAddPartModal();
  lastScanNoMatch = null; lastScanRawText = '';
  switchMainTab('Lookup'); setCategoryChip('ALL');
  document.getElementById('lookupSearchInput').value = item.part;
  document.getElementById('lookupClearBtn').classList.remove('hidden');
  renderLookupCards(); showAppToast(`Added ${item.part}`);
}

function openScannerModal() {
  document.getElementById('scannerHintText').textContent = 'Start Live Camera or Snap Module Label Photo';
  document.getElementById('scannerModal').classList.remove('hidden');
}

function closeScannerModal() {
  if (activeVideoStream) { activeVideoStream.getTracks().forEach(t => t.stop()); activeVideoStream = null; }
  clearInterval(barcodeTimer); barcodeTimer = null;
  const video = document.getElementById('liveScannerVideo');
  video.srcObject = null; video.classList.add('hidden');
  document.getElementById('scannerIdleState').classList.remove('hidden');
  document.getElementById('scannerModal').classList.add('hidden');
}

function editDistance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]; row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

// Tokens that are never part numbers: dates printed on labels, pure
// numbers/serials, wavelengths, specs, MAC/IP addresses, field labels.
function isNoiseToken(tok) {
  const t = tok.replace(/[^A-Z0-9\-\+\.\/]/g, '');
  if (!t) return true;
  if (/^\d{4}[-\/.]\d{1,2}[-\/.]\d{1,2}$/.test(t)) return true;        // 2026-12-28
  if (/^\d{1,2}[-\/.]\d{1,2}[-\/.]\d{2,4}$/.test(t)) return true;      // 28/12/2026, 12-28-26
  if (/^\d{1,2}[-\/.]\d{4}$/.test(t)) return true;                       // 12/2026
  if (/^(19|20)\d{2}$/.test(t)) return true;                               // bare year
  if (!/[A-Z]/.test(t)) return true;                                        // pure number/punct (serials, dates)
  if (/^(850|1270|1290|1310|1330|1490|1550|1577)(NM)?$/.test(t)) return true; // wavelength alone
  if (/^\d+(\.\d+)?(NM|KM|M|G|GBPS|DBM|DB|V|MA|C|W)$/.test(t)) return true; // spec values
  if (/^([0-9A-F]{2}[-:]){5}[0-9A-F]{2}$/.test(t)) return true;            // MAC address
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(t)) return true;                     // IP address
  if (['SN', 'S/N', 'PN', 'P/N', 'MODEL', 'DATE', 'MADE', 'CHINA', 'CLASS', 'LASER', 'ROHS', 'CE', 'FC'].includes(t)) return true;
  return false;
}

function extractPartNumberFromRawText(rawText) {
  if (!rawText) return null;
  const tokens = rawText.toUpperCase().replace(/[^A-Z0-9\-\+\.\/]/g, ' ').split(/\s+/).filter(Boolean)
    .filter(t => !isNoiseToken(t));
  for (const tok of tokens) {
    const cleanTok = tok.replace(/[^A-Z0-9\-\+]/g, '');
    if (cleanTok.length < 4) continue;
    const exact = catalog.find(m => m.part.toUpperCase() === cleanTok);
    if (exact) return exact.part;
  }
  for (const tok of tokens) {
    const cleanTok = tok.replace(/[^A-Z0-9\-\+]/g, '');
    if (cleanTok.length < 5) continue;
    const partial = catalog.find(m => m.part.toUpperCase().includes(cleanTok) || cleanTok.includes(m.part.toUpperCase()));
    if (partial) return partial.part;
  }
  for (const tok of tokens) {
    const cleanTok = tok.replace(/[^A-Z0-9\-\+]/g, '');
    if (cleanTok.length < 8 || !cleanTok.includes('-')) continue;
    let best = null, bestDist = 3;
    for (const m of catalog) {
      const part = m.part.toUpperCase();
      if (Math.abs(part.length - cleanTok.length) > 2) continue;
      const d = editDistance(cleanTok, part);
      if (d < bestDist) { bestDist = d; best = m; }
    }
    if (best) return best.part;
  }
  // No catalog match: return the most part-number-shaped token (if any) so
  // the caller can offer "Add this part" instead of searching label noise.
  let bestTok = null, bestScore = 0;
  for (const tok of tokens) {
    const t = tok.replace(/[^A-Z0-9\-\+]/g, '');
    if (t.length < 6 || !/[A-Z]/.test(t) || !/[0-9]/.test(t)) continue;
    if (!t.includes('-') && !/(QSFP|SFP|XFP)/.test(t)) continue; // serials have no hyphen/keyword
    let score = 0;
    if (/(QSFP28|QSFP|SFP28|SFP\+|SFP|XFP)/.test(t)) score += 5;
    if (/^[A-Z0-9]{2,4}-/.test(t)) score += 3;   // brand prefix like 6C-
    if (t.includes('-')) score += 2;
    if (t.includes('+')) score += 1;
    if (score > bestScore) { bestScore = score; bestTok = t; }
  }
  return bestTok;
}

async function decodeFrameWithUniversalEngines(sourceCanvasOrVideo, width, height) {
  if ('BarcodeDetector' in window) {
    try {
      const detector = new BarcodeDetector({ formats: ['qr_code', 'code_128', 'code_39', 'ean_13', 'ean_8', 'data_matrix', 'upc_a'] });
      const found = await detector.detect(sourceCanvasOrVideo);
      if (found && found.length > 0 && found[0].rawValue) return found[0].rawValue.trim();
    } catch (err) {}
  }
  if (typeof jsQR === 'function' && width > 0 && height > 0) {
    try {
      const canvas = document.getElementById('scannerWorkCanvas');
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (sourceCanvasOrVideo !== canvas) {
        canvas.width = width; canvas.height = height;
        ctx.drawImage(sourceCanvasOrVideo, 0, 0, width, height);
      }
      const imgData = ctx.getImageData(0, 0, width, height);
      const qrResult = jsQR(imgData.data, width, height, { inversionAttempts: 'attemptBoth' });
      if (qrResult && qrResult.data) return qrResult.data.trim();
    } catch (err) {}
  }
  return null;
}

async function startLiveBarcodeCamera() {
  const video = document.getElementById('liveScannerVideo');
  const idle = document.getElementById('scannerIdleState');
  const hint = document.getElementById('scannerHintText');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    hint.textContent = 'Live stream not supported in this WebView. Tap "Snap / Photo Scan" below!';
    showAppToast('Use Snap / Photo Scan button');
    return;
  }
  try {
    try {
      activeVideoStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
    } catch (primaryErr) {
      activeVideoStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    }
    video.srcObject = activeVideoStream;
    await video.play();
    video.classList.remove('hidden'); idle.classList.add('hidden');
    showAppToast('Camera Active — Hold QR/Barcode steady');
    clearInterval(barcodeTimer);
    let decoding = false;
    barcodeTimer = setInterval(async () => {
      if (!activeVideoStream || video.readyState < 2 || decoding) return;
      decoding = true;
      try {
        const rawCode = await decodeFrameWithUniversalEngines(video, video.videoWidth || 640, video.videoHeight || 480);
        if (rawCode) {
          const matchedPart = extractPartNumberFromRawText(rawCode);
          if (matchedPart) { closeScannerModal(); triggerQuickScanTest(matchedPart, rawCode); }
          else hint.textContent = 'Code read, but no part number in it. Try the label photo scan.';
        }
      } finally {
        decoding = false;
      }
    }, 450);
  } catch (err) {
    const isDenied = err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError');
    hint.textContent = isDenied
      ? 'Camera permission blocked in App Settings. Allow Camera permission or use "Snap / Photo Scan".'
      : 'Live preview restricted on this device. Tap "Snap / Photo Scan" to capture sticker photo!';
    showAppToast('Camera fallback: Use Snap / Photo Scan');
  }
}

async function handlePhotoBarcodeScan(e) {
  const file = e.target.files[0];
  if (!file) return;
  const hint = document.getElementById('scannerHintText');
  hint.textContent = 'Scanning barcode & reading sticker text...';
  showAppToast('Analyzing module sticker...');
  try {
    const imgUrl = URL.createObjectURL(file);
    const img = new Image();
    await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; img.src = imgUrl; });
    const scale = Math.min(1, 1024 / Math.max(img.width, img.height));
    const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
    const canvas = document.getElementById('scannerWorkCanvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);
    URL.revokeObjectURL(imgUrl);

    const decodedBarcode = await decodeFrameWithUniversalEngines(canvas, w, h);
    if (decodedBarcode) {
      const barcodePart = extractPartNumberFromRawText(decodedBarcode);
      if (barcodePart) { closeScannerModal(); triggerQuickScanTest(barcodePart, decodedBarcode); return; }
      // Barcode held only a serial/date — fall through to OCR label reading.
    }
    if (window.Tesseract && typeof Tesseract.recognize === 'function') {
      const ocrRes = await Tesseract.recognize(canvas, 'eng');
      const ocrText = ocrRes && ocrRes.data ? ocrRes.data.text : '';
      const ocrMatch = extractPartNumberFromRawText(ocrText);
      if (ocrMatch) { closeScannerModal(); triggerQuickScanTest(ocrMatch, [decodedBarcode, ocrText].filter(Boolean).join('\n')); return; }
    }
    const fileMatch = extractPartNumberFromRawText(file.name.replace(/\.[^/.]+$/, '').toUpperCase());
    if (fileMatch) { closeScannerModal(); triggerQuickScanTest(fileMatch, file.name); }
    else { hint.textContent = 'No readable Part Number found in photo. Ensure clear lighting & retry.'; showAppToast('Could not read sticker — try closer photo'); }
  } catch (err) {
    hint.textContent = 'Photo scan error. Please retry with a clearer photo.';
    showAppToast('Scan failed — retry photo');
  } finally {
    e.target.value = '';
  }
}

function triggerQuickScanTest(partCode, rawText) {
  closeScannerModal(); switchMainTab('Lookup');
  const exact = catalog.find(m => m.part.toLowerCase() === partCode.toLowerCase());
  lastScanNoMatch = exact ? null : partCode;
  lastScanRawText = exact ? '' : (rawText || partCode);
  const inp = document.getElementById('lookupSearchInput');
  inp.value = partCode;
  document.getElementById('lookupClearBtn').classList.remove('hidden');
  setCategoryChip('ALL'); // renders the list (incl. Not in Catalog state)
  if (exact) { openDatasheetModal(exact.id); showAppToast(`Scanned: ${partCode}`); }
  else showAppToast(`Not in catalog: ${partCode} — tap Add This Part`);
}

function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const area = document.getElementById('copyHelperArea');
  area.value = text; area.select();
  try { document.execCommand('copy'); } catch (e) {}
}

function triggerDownload(content, mime, filename) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

let toastTimeout = null;
function showAppToast(msg) {
  const el = document.getElementById('appToast');
  document.getElementById('appToastMsg').textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => el.classList.add('hidden'), 2400);
}

function syncSelectDropdowns() {
  const optionsHtml = catalog.map(m => `<option value="${m.id}">${escapeHtml(m.part)} (${escapeHtml(m.rate)} • ${escapeHtml(m.reach)})</option>`).join('');
  const lossSel = document.getElementById('lossModuleSelect');
  const cmpSel = document.getElementById('comparePickerSelect');
  const fieldSel = document.getElementById('fieldPartSelect');
  const prevLoss = lossSel ? lossSel.value : '';
  if (lossSel) {
    lossSel.innerHTML = optionsHtml;
    lossSel.value = prevLoss && catalog.some(m => String(m.id) === prevLoss) ? prevLoss : '90';
    if (!lossSel.value) lossSel.selectedIndex = 0;
  }
  if (cmpSel) cmpSel.innerHTML = optionsHtml;
  if (fieldSel) fieldSel.innerHTML = optionsHtml;
  const catCount = document.getElementById('catalogCountText');
  if (catCount) catCount.textContent = String(catalog.length);
}

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  closeNavDrawer(); closeDatasheetModal(); closeAddPartModal();
  if (!document.getElementById('scannerModal').classList.contains('hidden')) closeScannerModal();
});

window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('lookupSearchInput').addEventListener('input', (e) => {
    if (!lastScanNoMatch || e.target.value.trim().toUpperCase() !== lastScanNoMatch.toUpperCase()) { lastScanNoMatch = null; lastScanRawText = ''; }
    renderLookupCards();
  });
  updateHeaderAndNavCounts();
  syncSelectDropdowns();
  renderLookupCards();
  calculateSubnetAndVlan();
  renderVendorCli();
  onLossModuleChange();
  renderDwdmTable();
  renderCompareTable();
  renderSavedFieldLogs();
});
