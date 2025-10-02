var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt0.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_1 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Kzthlzat_2 = new ol.format.GeoJSON();
var features_Kzthlzat_2 = format_Kzthlzat_2.readFeatures(json_Kzthlzat_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Kzthlzat_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Kzthlzat_2.addFeatures(features_Kzthlzat_2);
var lyr_Kzthlzat_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Kzthlzat_2, 
                style: style_Kzthlzat_2,
                popuplayertitle: 'Közúthálózat',
                interactive: true,
                title: '<img src="styles/legend/Kzthlzat_2.png" /> Közúthálózat'
            });
var format_Klterlet_3 = new ol.format.GeoJSON();
var features_Klterlet_3 = format_Klterlet_3.readFeatures(json_Klterlet_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Klterlet_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Klterlet_3.addFeatures(features_Klterlet_3);
var lyr_Klterlet_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Klterlet_3, 
                style: style_Klterlet_3,
                popuplayertitle: 'Külterület',
                interactive: true,
                title: '<img src="styles/legend/Klterlet_3.png" /> Külterület'
            });
var format_Belterlet_4 = new ol.format.GeoJSON();
var features_Belterlet_4 = format_Belterlet_4.readFeatures(json_Belterlet_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Belterlet_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Belterlet_4.addFeatures(features_Belterlet_4);
var lyr_Belterlet_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Belterlet_4, 
                style: style_Belterlet_4,
                popuplayertitle: 'Belterület',
                interactive: true,
                title: '<img src="styles/legend/Belterlet_4.png" /> Belterület'
            });
var format_madrvdelmiterlet_5 = new ol.format.GeoJSON();
var features_madrvdelmiterlet_5 = format_madrvdelmiterlet_5.readFeatures(json_madrvdelmiterlet_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_madrvdelmiterlet_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_madrvdelmiterlet_5.addFeatures(features_madrvdelmiterlet_5);
var lyr_madrvdelmiterlet_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_madrvdelmiterlet_5, 
                style: style_madrvdelmiterlet_5,
                popuplayertitle: 'madárvédelmi terület',
                interactive: true,
                title: '<img src="styles/legend/madrvdelmiterlet_5.png" /> madárvédelmi terület'
            });
var format_termszetmegrzsiterlet_6 = new ol.format.GeoJSON();
var features_termszetmegrzsiterlet_6 = format_termszetmegrzsiterlet_6.readFeatures(json_termszetmegrzsiterlet_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_termszetmegrzsiterlet_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_termszetmegrzsiterlet_6.addFeatures(features_termszetmegrzsiterlet_6);
var lyr_termszetmegrzsiterlet_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_termszetmegrzsiterlet_6, 
                style: style_termszetmegrzsiterlet_6,
                popuplayertitle: 'természetmegőrzési terület',
                interactive: true,
                title: '<img src="styles/legend/termszetmegrzsiterlet_6.png" /> természetmegőrzési terület'
            });
var format_nemzetipark_7 = new ol.format.GeoJSON();
var features_nemzetipark_7 = format_nemzetipark_7.readFeatures(json_nemzetipark_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_nemzetipark_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_nemzetipark_7.addFeatures(features_nemzetipark_7);
var lyr_nemzetipark_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_nemzetipark_7, 
                style: style_nemzetipark_7,
                popuplayertitle: 'nemzeti park',
                interactive: true,
                title: '<img src="styles/legend/nemzetipark_7.png" /> nemzeti park'
            });
var format_tjvdelmikrzet_8 = new ol.format.GeoJSON();
var features_tjvdelmikrzet_8 = format_tjvdelmikrzet_8.readFeatures(json_tjvdelmikrzet_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tjvdelmikrzet_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tjvdelmikrzet_8.addFeatures(features_tjvdelmikrzet_8);
var lyr_tjvdelmikrzet_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tjvdelmikrzet_8, 
                style: style_tjvdelmikrzet_8,
                popuplayertitle: 'tájvédelmi körzet',
                interactive: true,
                title: '<img src="styles/legend/tjvdelmikrzet_8.png" /> tájvédelmi körzet'
            });
var format_termszetvdelmiterlet_9 = new ol.format.GeoJSON();
var features_termszetvdelmiterlet_9 = format_termszetvdelmiterlet_9.readFeatures(json_termszetvdelmiterlet_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_termszetvdelmiterlet_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_termszetvdelmiterlet_9.addFeatures(features_termszetvdelmiterlet_9);
var lyr_termszetvdelmiterlet_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_termszetvdelmiterlet_9, 
                style: style_termszetvdelmiterlet_9,
                popuplayertitle: 'természetvédelmi terület',
                interactive: true,
                title: '<img src="styles/legend/termszetvdelmiterlet_9.png" /> természetvédelmi terület'
            });
var format_Vzfolysok_10 = new ol.format.GeoJSON();
var features_Vzfolysok_10 = format_Vzfolysok_10.readFeatures(json_Vzfolysok_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Vzfolysok_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vzfolysok_10.addFeatures(features_Vzfolysok_10);
var lyr_Vzfolysok_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vzfolysok_10, 
                style: style_Vzfolysok_10,
                popuplayertitle: 'Vízfolyások',
                interactive: true,
                title: '<img src="styles/legend/Vzfolysok_10.png" /> Vízfolyások'
            });
var format_llvizek_11 = new ol.format.GeoJSON();
var features_llvizek_11 = format_llvizek_11.readFeatures(json_llvizek_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_llvizek_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_llvizek_11.addFeatures(features_llvizek_11);
var lyr_llvizek_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_llvizek_11, 
                style: style_llvizek_11,
                popuplayertitle: 'Állóvizek',
                interactive: true,
                title: '<img src="styles/legend/llvizek_11.png" /> Állóvizek'
            });
var format_Vasthlzat_12 = new ol.format.GeoJSON();
var features_Vasthlzat_12 = format_Vasthlzat_12.readFeatures(json_Vasthlzat_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Vasthlzat_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vasthlzat_12.addFeatures(features_Vasthlzat_12);
var lyr_Vasthlzat_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vasthlzat_12, 
                style: style_Vasthlzat_12,
                popuplayertitle: 'Vasúthálózat',
                interactive: true,
                title: '<img src="styles/legend/Vasthlzat_12.png" /> Vasúthálózat'
            });
var format_Vgnytengely_13 = new ol.format.GeoJSON();
var features_Vgnytengely_13 = format_Vgnytengely_13.readFeatures(json_Vgnytengely_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Vgnytengely_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vgnytengely_13.addFeatures(features_Vgnytengely_13);
var lyr_Vgnytengely_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vgnytengely_13, 
                style: style_Vgnytengely_13,
                popuplayertitle: 'Vágánytengely',
                interactive: true,
                title: '<img src="styles/legend/Vgnytengely_13.png" /> Vágánytengely'
            });
var group_Orszgosjelentsgvdetttermszetiterletek = new ol.layer.Group({
                                layers: [lyr_nemzetipark_7,lyr_tjvdelmikrzet_8,lyr_termszetvdelmiterlet_9,],
                                fold: 'open',
                                title: 'Országos jelentőségű védett természeti területek'});
var group_Natura2000terlet = new ol.layer.Group({
                                layers: [lyr_madrvdelmiterlet_5,lyr_termszetmegrzsiterlet_6,],
                                fold: 'open',
                                title: 'Natura 2000 terület'});

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_OpenStreetMap_1.setVisible(true);lyr_Kzthlzat_2.setVisible(true);lyr_Klterlet_3.setVisible(true);lyr_Belterlet_4.setVisible(true);lyr_madrvdelmiterlet_5.setVisible(true);lyr_termszetmegrzsiterlet_6.setVisible(true);lyr_nemzetipark_7.setVisible(true);lyr_tjvdelmikrzet_8.setVisible(true);lyr_termszetvdelmiterlet_9.setVisible(true);lyr_Vzfolysok_10.setVisible(true);lyr_llvizek_11.setVisible(true);lyr_Vasthlzat_12.setVisible(true);lyr_Vgnytengely_13.setVisible(true);
var layersList = [lyr_GoogleSatelliteHybrid_0,lyr_OpenStreetMap_1,lyr_Kzthlzat_2,lyr_Klterlet_3,lyr_Belterlet_4,group_Natura2000terlet,group_Orszgosjelentsgvdetttermszetiterletek,lyr_Vzfolysok_10,lyr_llvizek_11,lyr_Vasthlzat_12,lyr_Vgnytengely_13];
lyr_Kzthlzat_2.set('fieldAliases', {'KSZAM': 'KSZAM', 'UTNEV': 'UTNEV', 'PKOD': 'PKOD', 'KKOD': 'KKOD', 'VVKOD': 'VVKOD', 'KSZELV': 'KSZELV', 'VSZELV': 'VSZELV', 'RSHOSSZ': 'RSHOSSZ', 'REGIO': 'REGIO', 'MEGYE': 'MEGYE', 'KUTKA': 'KUTKA', 'NUTKA': 'NUTKA', 'NUTKA1': 'NUTKA1', 'NUTKA2': 'NUTKA2', 'ZKODM': 'ZKODM', 'RBAL': 'RBAL', 'ROADEV': 'ROADEV', 'FSZALL': 'FSZALL', 'SULYKORL': 'SULYKORL', 'EDID': 'EDID', 'SZAKJEL': 'SZAKJEL', });
lyr_Klterlet_3.set('fieldAliases', {'Entity': 'Entity', 'Handle': 'Handle', 'Layer': 'Layer', 'LyrFrzn': 'LyrFrzn', 'LyrOn': 'LyrOn', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', 'DocUpdate': 'DocUpdate', 'DocId': 'DocId', 'GlobalWidt': 'GlobalWidt', 'KITERO_TIP': 'KITERO_TIP', 'SZAM': 'SZAM', 'KITEROTIPU': 'KITEROTIPU', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Belterlet_4.set('fieldAliases', {'Entity': 'Entity', 'Handle': 'Handle', 'Layer': 'Layer', 'LyrFrzn': 'LyrFrzn', 'LyrOn': 'LyrOn', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', 'DocUpdate': 'DocUpdate', 'DocId': 'DocId', 'GlobalWidt': 'GlobalWidt', 'KITERO_TIP': 'KITERO_TIP', 'SZAM': 'SZAM', 'KITEROTIPU': 'KITEROTIPU', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_madrvdelmiterlet_5.set('fieldAliases', {'Nev': 'Nev', 'Azonosito': 'Azonosito', 'Tipus': 'Tipus', 'NPI_mukode': 'NPI_mukode', 'NPI_illete': 'NPI_illete', 'Megjegyzes': 'Megjegyzes', 'INMOD': 'INMOD', 'Terulet_ha': 'Terulet_ha', 'centroid_x': 'centroid_x', 'centroid_y': 'centroid_y', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'SVK': 'SVK', 'Erintett': 'Erintett', 'NKPgsm': 'NKPgsm', 'ErintTHV': 'ErintTHV', 'DAL': 'DAL', });
lyr_termszetmegrzsiterlet_6.set('fieldAliases', {'Nev': 'Nev', 'Azonosito': 'Azonosito', 'Megjegyzes': 'Megjegyzes', 'Terulet_ha': 'Terulet_ha', 'NPI_mukode': 'NPI_mukode', 'Prioritas': 'Prioritas', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'SVK': 'SVK', 'Erintett': 'Erintett', 'NKPgsm': 'NKPgsm', 'ErintTHV': 'ErintTHV', 'DAL': 'DAL', });
lyr_nemzetipark_7.set('fieldAliases', {'NPI': 'NPI', 'TELJES_NEV': 'TELJES_NEV', 'TKNYV_SZAM': 'TKNYV_SZAM', 'VEDKATEG': 'VEDKATEG', 'terulet_ha': 'terulet_ha', 'Shape_Leng': 'Shape_Leng', 'Erintett': 'Erintett', 'NKPgsm': 'NKPgsm', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_tjvdelmikrzet_8.set('fieldAliases', {'NPI': 'NPI', 'TELJES_NEV': 'TELJES_NEV', 'TKNYV_SZAM': 'TKNYV_SZAM', 'VEDKATEG': 'VEDKATEG', 'terulet_ha': 'terulet_ha', 'Shape_Leng': 'Shape_Leng', 'Erintett': 'Erintett', 'NKPgsm': 'NKPgsm', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_termszetvdelmiterlet_9.set('fieldAliases', {'NPI': 'NPI', 'TELJES_NEV': 'TELJES_NEV', 'TKNYV_SZAM': 'TKNYV_SZAM', 'VEDKATEG': 'VEDKATEG', 'terulet_ha': 'terulet_ha', 'Shape_Leng': 'Shape_Leng', 'Erintett': 'Erintett', 'NKPgsm': 'NKPgsm', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_Vzfolysok_10.set('fieldAliases', {'Entity': 'Entity', 'Handle': 'Handle', 'Layer': 'Layer', 'LyrFrzn': 'LyrFrzn', 'LyrOn': 'LyrOn', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', 'DocUpdate': 'DocUpdate', 'DocId': 'DocId', 'GlobalWidt': 'GlobalWidt', 'KITERO_TIP': 'KITERO_TIP', 'SZAM': 'SZAM', 'KITEROTIPU': 'KITEROTIPU', 'KITÉRŐ_S': 'KITÉRŐ_S', 'TÍPUS': 'TÍPUS', 'Shape_Leng': 'Shape_Leng', 'path': 'path', });
lyr_llvizek_11.set('fieldAliases', {'Entity': 'Entity', 'Handle': 'Handle', 'Layer': 'Layer', 'LyrFrzn': 'LyrFrzn', 'LyrOn': 'LyrOn', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', 'DocUpdate': 'DocUpdate', 'DocId': 'DocId', 'GlobalWidt': 'GlobalWidt', 'KITERO_TIP': 'KITERO_TIP', 'SZAM': 'SZAM', 'KITEROTIPU': 'KITEROTIPU', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Vasthlzat_12.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', });
lyr_Vgnytengely_13.set('fieldAliases', {'Entity': 'Entity', 'Handle': 'Handle', 'Layer': 'Layer', 'LyrFrzn': 'LyrFrzn', 'LyrOn': 'LyrOn', 'Color': 'Color', 'Linetype': 'Linetype', 'Elevation': 'Elevation', 'LineWt': 'LineWt', 'RefName': 'RefName', 'DocUpdate': 'DocUpdate', 'DocId': 'DocId', 'GlobalWidt': 'GlobalWidt', 'KITERO_TIP': 'KITERO_TIP', 'SZAM': 'SZAM', 'KITEROTIPU': 'KITEROTIPU', 'KITÉRŐ_S': 'KITÉRŐ_S', 'TÍPUS': 'TÍPUS', 'Shape_Leng': 'Shape_Leng', });
lyr_Kzthlzat_2.set('fieldImages', {'KSZAM': 'TextEdit', 'UTNEV': 'TextEdit', 'PKOD': 'Range', 'KKOD': 'TextEdit', 'VVKOD': 'TextEdit', 'KSZELV': 'TextEdit', 'VSZELV': 'TextEdit', 'RSHOSSZ': 'TextEdit', 'REGIO': 'TextEdit', 'MEGYE': 'TextEdit', 'KUTKA': 'TextEdit', 'NUTKA': 'TextEdit', 'NUTKA1': 'TextEdit', 'NUTKA2': 'TextEdit', 'ZKODM': 'TextEdit', 'RBAL': 'TextEdit', 'ROADEV': 'DateTime', 'FSZALL': 'TextEdit', 'SULYKORL': 'TextEdit', 'EDID': 'TextEdit', 'SZAKJEL': 'TextEdit', });
lyr_Klterlet_3.set('fieldImages', {'Entity': 'TextEdit', 'Handle': 'TextEdit', 'Layer': 'TextEdit', 'LyrFrzn': 'Range', 'LyrOn': 'Range', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', 'DocUpdate': 'DateTime', 'DocId': 'TextEdit', 'GlobalWidt': 'TextEdit', 'KITERO_TIP': 'TextEdit', 'SZAM': 'TextEdit', 'KITEROTIPU': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Belterlet_4.set('fieldImages', {'Entity': 'TextEdit', 'Handle': 'TextEdit', 'Layer': 'TextEdit', 'LyrFrzn': 'Range', 'LyrOn': 'Range', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', 'DocUpdate': 'DateTime', 'DocId': 'TextEdit', 'GlobalWidt': 'TextEdit', 'KITERO_TIP': 'TextEdit', 'SZAM': 'TextEdit', 'KITEROTIPU': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_madrvdelmiterlet_5.set('fieldImages', {'Nev': 'TextEdit', 'Azonosito': 'TextEdit', 'Tipus': 'TextEdit', 'NPI_mukode': 'TextEdit', 'NPI_illete': 'TextEdit', 'Megjegyzes': 'TextEdit', 'INMOD': 'TextEdit', 'Terulet_ha': 'TextEdit', 'centroid_x': 'TextEdit', 'centroid_y': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'SVK': 'Range', 'Erintett': 'Range', 'NKPgsm': 'Range', 'ErintTHV': 'Range', 'DAL': 'Range', });
lyr_termszetmegrzsiterlet_6.set('fieldImages', {'Nev': 'TextEdit', 'Azonosito': 'TextEdit', 'Megjegyzes': 'TextEdit', 'Terulet_ha': 'TextEdit', 'NPI_mukode': 'TextEdit', 'Prioritas': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'SVK': 'Range', 'Erintett': 'Range', 'NKPgsm': 'Range', 'ErintTHV': 'Range', 'DAL': 'Range', });
lyr_nemzetipark_7.set('fieldImages', {'NPI': 'TextEdit', 'TELJES_NEV': 'TextEdit', 'TKNYV_SZAM': 'TextEdit', 'VEDKATEG': 'TextEdit', 'terulet_ha': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Erintett': 'TextEdit', 'NKPgsm': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_tjvdelmikrzet_8.set('fieldImages', {'NPI': 'TextEdit', 'TELJES_NEV': 'TextEdit', 'TKNYV_SZAM': 'TextEdit', 'VEDKATEG': 'TextEdit', 'terulet_ha': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Erintett': 'TextEdit', 'NKPgsm': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_termszetvdelmiterlet_9.set('fieldImages', {'NPI': 'TextEdit', 'TELJES_NEV': 'TextEdit', 'TKNYV_SZAM': 'TextEdit', 'VEDKATEG': 'TextEdit', 'terulet_ha': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Erintett': 'TextEdit', 'NKPgsm': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Vzfolysok_10.set('fieldImages', {'Entity': 'TextEdit', 'Handle': 'TextEdit', 'Layer': 'TextEdit', 'LyrFrzn': 'Range', 'LyrOn': 'Range', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', 'DocUpdate': 'DateTime', 'DocId': 'TextEdit', 'GlobalWidt': 'TextEdit', 'KITERO_TIP': 'TextEdit', 'SZAM': 'TextEdit', 'KITEROTIPU': 'TextEdit', 'KITÉRŐ_S': 'TextEdit', 'TÍPUS': 'TextEdit', 'Shape_Leng': 'TextEdit', 'path': 'TextEdit', });
lyr_llvizek_11.set('fieldImages', {'Entity': 'TextEdit', 'Handle': 'TextEdit', 'Layer': 'TextEdit', 'LyrFrzn': 'Range', 'LyrOn': 'Range', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', 'DocUpdate': 'DateTime', 'DocId': 'TextEdit', 'GlobalWidt': 'TextEdit', 'KITERO_TIP': 'TextEdit', 'SZAM': 'TextEdit', 'KITEROTIPU': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Vasthlzat_12.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'layer': 'TextEdit', 'bridge': 'TextEdit', 'tunnel': 'TextEdit', });
lyr_Vgnytengely_13.set('fieldImages', {'Entity': 'TextEdit', 'Handle': 'TextEdit', 'Layer': 'TextEdit', 'LyrFrzn': 'Range', 'LyrOn': 'Range', 'Color': 'Range', 'Linetype': 'TextEdit', 'Elevation': 'TextEdit', 'LineWt': 'Range', 'RefName': 'TextEdit', 'DocUpdate': 'DateTime', 'DocId': 'TextEdit', 'GlobalWidt': 'TextEdit', 'KITERO_TIP': 'TextEdit', 'SZAM': 'TextEdit', 'KITEROTIPU': 'TextEdit', 'KITÉRŐ_S': 'TextEdit', 'TÍPUS': 'TextEdit', 'Shape_Leng': 'TextEdit', });
lyr_Kzthlzat_2.set('fieldLabels', {'KSZAM': 'no label', 'UTNEV': 'no label', 'PKOD': 'no label', 'KKOD': 'no label', 'VVKOD': 'no label', 'KSZELV': 'no label', 'VSZELV': 'no label', 'RSHOSSZ': 'no label', 'REGIO': 'no label', 'MEGYE': 'no label', 'KUTKA': 'no label', 'NUTKA': 'no label', 'NUTKA1': 'no label', 'NUTKA2': 'no label', 'ZKODM': 'no label', 'RBAL': 'no label', 'ROADEV': 'no label', 'FSZALL': 'no label', 'SULYKORL': 'no label', 'EDID': 'no label', 'SZAKJEL': 'no label', });
lyr_Klterlet_3.set('fieldLabels', {'Entity': 'no label', 'Handle': 'no label', 'Layer': 'no label', 'LyrFrzn': 'no label', 'LyrOn': 'no label', 'Color': 'no label', 'Linetype': 'no label', 'Elevation': 'no label', 'LineWt': 'no label', 'RefName': 'no label', 'DocUpdate': 'no label', 'DocId': 'no label', 'GlobalWidt': 'no label', 'KITERO_TIP': 'no label', 'SZAM': 'no label', 'KITEROTIPU': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Belterlet_4.set('fieldLabels', {'Entity': 'no label', 'Handle': 'no label', 'Layer': 'no label', 'LyrFrzn': 'no label', 'LyrOn': 'no label', 'Color': 'no label', 'Linetype': 'no label', 'Elevation': 'no label', 'LineWt': 'no label', 'RefName': 'no label', 'DocUpdate': 'no label', 'DocId': 'no label', 'GlobalWidt': 'no label', 'KITERO_TIP': 'no label', 'SZAM': 'no label', 'KITEROTIPU': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_madrvdelmiterlet_5.set('fieldLabels', {'Nev': 'no label', 'Azonosito': 'no label', 'Tipus': 'no label', 'NPI_mukode': 'no label', 'NPI_illete': 'no label', 'Megjegyzes': 'no label', 'INMOD': 'no label', 'Terulet_ha': 'no label', 'centroid_x': 'no label', 'centroid_y': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'SVK': 'no label', 'Erintett': 'no label', 'NKPgsm': 'no label', 'ErintTHV': 'no label', 'DAL': 'no label', });
lyr_termszetmegrzsiterlet_6.set('fieldLabels', {'Nev': 'no label', 'Azonosito': 'no label', 'Megjegyzes': 'no label', 'Terulet_ha': 'no label', 'NPI_mukode': 'no label', 'Prioritas': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'SVK': 'no label', 'Erintett': 'no label', 'NKPgsm': 'no label', 'ErintTHV': 'no label', 'DAL': 'no label', });
lyr_nemzetipark_7.set('fieldLabels', {'NPI': 'no label', 'TELJES_NEV': 'no label', 'TKNYV_SZAM': 'no label', 'VEDKATEG': 'no label', 'terulet_ha': 'no label', 'Shape_Leng': 'no label', 'Erintett': 'no label', 'NKPgsm': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_tjvdelmikrzet_8.set('fieldLabels', {'NPI': 'no label', 'TELJES_NEV': 'no label', 'TKNYV_SZAM': 'no label', 'VEDKATEG': 'no label', 'terulet_ha': 'no label', 'Shape_Leng': 'no label', 'Erintett': 'no label', 'NKPgsm': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_termszetvdelmiterlet_9.set('fieldLabels', {'NPI': 'no label', 'TELJES_NEV': 'no label', 'TKNYV_SZAM': 'no label', 'VEDKATEG': 'no label', 'terulet_ha': 'no label', 'Shape_Leng': 'no label', 'Erintett': 'no label', 'NKPgsm': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_Vzfolysok_10.set('fieldLabels', {'Entity': 'no label', 'Handle': 'no label', 'Layer': 'no label', 'LyrFrzn': 'no label', 'LyrOn': 'no label', 'Color': 'no label', 'Linetype': 'no label', 'Elevation': 'no label', 'LineWt': 'no label', 'RefName': 'no label', 'DocUpdate': 'no label', 'DocId': 'no label', 'GlobalWidt': 'no label', 'KITERO_TIP': 'no label', 'SZAM': 'no label', 'KITEROTIPU': 'no label', 'KITÉRŐ_S': 'no label', 'TÍPUS': 'no label', 'Shape_Leng': 'no label', 'path': 'no label', });
lyr_llvizek_11.set('fieldLabels', {'Entity': 'no label', 'Handle': 'no label', 'Layer': 'no label', 'LyrFrzn': 'no label', 'LyrOn': 'no label', 'Color': 'no label', 'Linetype': 'no label', 'Elevation': 'no label', 'LineWt': 'no label', 'RefName': 'no label', 'DocUpdate': 'no label', 'DocId': 'no label', 'GlobalWidt': 'no label', 'KITERO_TIP': 'no label', 'SZAM': 'no label', 'KITEROTIPU': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Vasthlzat_12.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', });
lyr_Vgnytengely_13.set('fieldLabels', {'Entity': 'no label', 'Handle': 'no label', 'Layer': 'no label', 'LyrFrzn': 'no label', 'LyrOn': 'no label', 'Color': 'no label', 'Linetype': 'no label', 'Elevation': 'no label', 'LineWt': 'no label', 'RefName': 'no label', 'DocUpdate': 'no label', 'DocId': 'no label', 'GlobalWidt': 'no label', 'KITERO_TIP': 'no label', 'SZAM': 'no label', 'KITEROTIPU': 'no label', 'KITÉRŐ_S': 'no label', 'TÍPUS': 'no label', 'Shape_Leng': 'no label', });
lyr_Vgnytengely_13.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});