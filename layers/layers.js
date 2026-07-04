var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_property_boundaries_1 = new ol.format.GeoJSON();
var features_property_boundaries_1 = format_property_boundaries_1.readFeatures(json_property_boundaries_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_property_boundaries_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_property_boundaries_1.addFeatures(features_property_boundaries_1);
var lyr_property_boundaries_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_property_boundaries_1, 
                style: style_property_boundaries_1,
                popuplayertitle: 'property_boundaries',
                interactive: true,
                title: '<img src="styles/legend/property_boundaries_1.png" /> property_boundaries'
            });
var format_blocks_2 = new ol.format.GeoJSON();
var features_blocks_2 = format_blocks_2.readFeatures(json_blocks_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_blocks_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_blocks_2.addFeatures(features_blocks_2);
var lyr_blocks_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_blocks_2, 
                style: style_blocks_2,
                popuplayertitle: 'blocks',
                interactive: true,
                title: '<img src="styles/legend/blocks_2.png" /> blocks'
            });
var format_Joinedlayer_3 = new ol.format.GeoJSON();
var features_Joinedlayer_3 = format_Joinedlayer_3.readFeatures(json_Joinedlayer_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Joinedlayer_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Joinedlayer_3.addFeatures(features_Joinedlayer_3);
var lyr_Joinedlayer_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Joinedlayer_3, 
                style: style_Joinedlayer_3,
                popuplayertitle: 'Joined layer',
                interactive: false,
    title: 'Joined layer<br />\
    <img src="styles/legend/Joinedlayer_3_0.png" /> Chardonnay<br />\
    <img src="styles/legend/Joinedlayer_3_1.png" /> Pinot Gris<br />\
    <img src="styles/legend/Joinedlayer_3_2.png" /> Pinot Meunier<br />\
    <img src="styles/legend/Joinedlayer_3_3.png" /> Pinot Noir<br />\
    <img src="styles/legend/Joinedlayer_3_4.png" /> Sauvignon Blanc<br />\
    <img src="styles/legend/Joinedlayer_3_5.png" /> Shiraz<br />\
    <img src="styles/legend/Joinedlayer_3_6.png" /> Viognier<br />' });
var format_blocks_finaljoined_layer_4 = new ol.format.GeoJSON();
var features_blocks_finaljoined_layer_4 = format_blocks_finaljoined_layer_4.readFeatures(json_blocks_finaljoined_layer_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_blocks_finaljoined_layer_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_blocks_finaljoined_layer_4.addFeatures(features_blocks_finaljoined_layer_4);
var lyr_blocks_finaljoined_layer_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_blocks_finaljoined_layer_4, 
                style: style_blocks_finaljoined_layer_4,
                popuplayertitle: 'blocks_final — joined_layer',
                interactive: true,
    title: 'blocks_final — joined_layer<br />\
    <img src="styles/legend/blocks_finaljoined_layer_4_0.png" /> Chardonnay<br />\
    <img src="styles/legend/blocks_finaljoined_layer_4_1.png" /> Pinot Gris<br />\
    <img src="styles/legend/blocks_finaljoined_layer_4_2.png" /> Pinot Meunier<br />\
    <img src="styles/legend/blocks_finaljoined_layer_4_3.png" /> Pinot Noir<br />\
    <img src="styles/legend/blocks_finaljoined_layer_4_4.png" /> Sauvignon Blanc<br />\
    <img src="styles/legend/blocks_finaljoined_layer_4_5.png" /> Shiraz<br />\
    <img src="styles/legend/blocks_finaljoined_layer_4_6.png" /> Viognier<br />\
    <img src="styles/legend/blocks_finaljoined_layer_4_7.png" /> <br />' });
var format_structures_5 = new ol.format.GeoJSON();
var features_structures_5 = format_structures_5.readFeatures(json_structures_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_structures_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_structures_5.addFeatures(features_structures_5);
var lyr_structures_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_structures_5, 
                style: style_structures_5,
                popuplayertitle: 'structures',
                interactive: true,
                title: '<img src="styles/legend/structures_5.png" /> structures'
            });
var format_land_tenure_6 = new ol.format.GeoJSON();
var features_land_tenure_6 = format_land_tenure_6.readFeatures(json_land_tenure_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_land_tenure_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_land_tenure_6.addFeatures(features_land_tenure_6);
var lyr_land_tenure_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_land_tenure_6, 
                style: style_land_tenure_6,
                popuplayertitle: 'land_tenure',
                interactive: true,
    title: 'land_tenure<br />\
    <img src="styles/legend/land_tenure_6_0.png" /> Common Property<br />\
    <img src="styles/legend/land_tenure_6_1.png" /> Leased<br />\
    <img src="styles/legend/land_tenure_6_2.png" /> <br />' });
var format_irrigationpipes_7 = new ol.format.GeoJSON();
var features_irrigationpipes_7 = format_irrigationpipes_7.readFeatures(json_irrigationpipes_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_irrigationpipes_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_irrigationpipes_7.addFeatures(features_irrigationpipes_7);
var lyr_irrigationpipes_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_irrigationpipes_7, 
                style: style_irrigationpipes_7,
                popuplayertitle: 'irrigation pipes',
                interactive: true,
                title: '<img src="styles/legend/irrigationpipes_7.png" /> irrigation pipes'
            });
var format_solenoids_8 = new ol.format.GeoJSON();
var features_solenoids_8 = format_solenoids_8.readFeatures(json_solenoids_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_solenoids_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_solenoids_8.addFeatures(features_solenoids_8);
cluster_solenoids_8 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_solenoids_8
});
var lyr_solenoids_8 = new ol.layer.Vector({
                declutter: false,
                source:cluster_solenoids_8, 
                style: style_solenoids_8,
                popuplayertitle: 'solenoids',
                interactive: true,
                title: '<img src="styles/legend/solenoids_8.png" /> solenoids'
            });
var format_dams_9 = new ol.format.GeoJSON();
var features_dams_9 = format_dams_9.readFeatures(json_dams_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_dams_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_dams_9.addFeatures(features_dams_9);
var lyr_dams_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_dams_9, 
                style: style_dams_9,
                popuplayertitle: 'dams',
                interactive: true,
                title: '<img src="styles/legend/dams_9.png" /> dams'
            });
var group_group1 = new ol.layer.Group({
                                layers: [lyr_GoogleSatellite_0,lyr_property_boundaries_1,lyr_blocks_2,lyr_Joinedlayer_3,lyr_blocks_finaljoined_layer_4,lyr_structures_5,lyr_land_tenure_6,lyr_irrigationpipes_7,lyr_solenoids_8,lyr_dams_9,],
                                fold: 'open',
                                title: 'group1'});

lyr_GoogleSatellite_0.setVisible(true);lyr_property_boundaries_1.setVisible(true);lyr_blocks_2.setVisible(true);lyr_Joinedlayer_3.setVisible(false);lyr_blocks_finaljoined_layer_4.setVisible(true);lyr_structures_5.setVisible(true);lyr_land_tenure_6.setVisible(true);lyr_irrigationpipes_7.setVisible(true);lyr_solenoids_8.setVisible(true);lyr_dams_9.setVisible(true);
var layersList = [group_group1];
lyr_property_boundaries_1.set('fieldAliases', {'fid': 'fid', 'property_name': 'property_name', 'area_ha': 'area_ha', });
lyr_blocks_2.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'yield_kg': 'yield_kg', });
lyr_Joinedlayer_3.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'yield_kg': 'yield_kg', 'block_id_2': 'block_id_2', 'row_from': 'row_from', 'row_to': 'row_to', 'variety': 'variety', 'clone': 'clone', 'rootstock': 'rootstock', 'year_planted': 'year_planted', 'total_vines': 'total_vines', 'area_ha': 'area_ha', 'area_acres': 'area_acres', 'row_spacing': 'row_spacing', 'vine_spacing': 'vine_spacing', 'colour': 'colour', });
lyr_blocks_finaljoined_layer_4.set('fieldAliases', {'fid': 'fid', 'block_id': 'block_id', 'yield_kg': 'yield_kg', 'block_id_2': 'block_id_2', 'row_from': 'row_from', 'row_to': 'row_to', 'variety': 'variety', 'clone': 'clone', 'rootstock': 'rootstock', 'year_planted': 'year_planted', 'total_vines': 'total_vines', 'area_ha': 'area_ha', 'area_acres': 'area_acres', 'row_spacing': 'row_spacing', 'vine_spacing': 'vine_spacing', 'colour': 'colour', });
lyr_structures_5.set('fieldAliases', {'fid': 'fid', 'name': 'name', });
lyr_land_tenure_6.set('fieldAliases', {'fid': 'fid', 'name': 'name', 'tenure_type': 'tenure_type', 'owner': 'owner', 'area_ha': 'area_ha', });
lyr_irrigationpipes_7.set('fieldAliases', {'fid': 'fid', 'pipe_type': 'pipe_type', 'diameter_mm': 'diameter_mm', 'material': 'material', });
lyr_solenoids_8.set('fieldAliases', {'fid': 'fid', 'solenoide_id': 'solenoide_id', 'block_id': 'block_id', 'zone': 'zone', 'valve_size': 'valve_size', });
lyr_dams_9.set('fieldAliases', {'fid': 'fid', 'name': 'name', 'capacity': 'capacity', });
lyr_property_boundaries_1.set('fieldImages', {'fid': '', 'property_name': '', 'area_ha': '', });
lyr_blocks_2.set('fieldImages', {'fid': 'TextEdit', 'block_id': 'TextEdit', 'yield_kg': 'TextEdit', });
lyr_Joinedlayer_3.set('fieldImages', {'fid': 'TextEdit', 'block_id': 'TextEdit', 'yield_kg': 'TextEdit', 'block_id_2': 'TextEdit', 'row_from': 'TextEdit', 'row_to': 'TextEdit', 'variety': 'TextEdit', 'clone': 'TextEdit', 'rootstock': 'TextEdit', 'year_planted': 'TextEdit', 'total_vines': 'TextEdit', 'area_ha': 'TextEdit', 'area_acres': 'TextEdit', 'row_spacing': 'TextEdit', 'vine_spacing': 'TextEdit', 'colour': 'TextEdit', });
lyr_blocks_finaljoined_layer_4.set('fieldImages', {'fid': 'TextEdit', 'block_id': 'TextEdit', 'yield_kg': 'TextEdit', 'block_id_2': 'TextEdit', 'row_from': 'TextEdit', 'row_to': 'TextEdit', 'variety': 'TextEdit', 'clone': 'TextEdit', 'rootstock': 'TextEdit', 'year_planted': 'TextEdit', 'total_vines': 'TextEdit', 'area_ha': 'TextEdit', 'area_acres': 'TextEdit', 'row_spacing': 'TextEdit', 'vine_spacing': 'TextEdit', 'colour': 'TextEdit', });
lyr_structures_5.set('fieldImages', {'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_land_tenure_6.set('fieldImages', {'fid': 'TextEdit', 'name': 'TextEdit', 'tenure_type': 'TextEdit', 'owner': 'TextEdit', 'area_ha': 'TextEdit', });
lyr_irrigationpipes_7.set('fieldImages', {'fid': '', 'pipe_type': '', 'diameter_mm': '', 'material': '', });
lyr_solenoids_8.set('fieldImages', {'fid': '', 'solenoide_id': '', 'block_id': '', 'zone': '', 'valve_size': '', });
lyr_dams_9.set('fieldImages', {'fid': 'TextEdit', 'name': 'TextEdit', 'capacity': 'TextEdit', });
lyr_property_boundaries_1.set('fieldLabels', {'fid': 'no label', 'property_name': 'header label - visible with data', 'area_ha': 'no label', });
lyr_blocks_2.set('fieldLabels', {'fid': 'hidden field', 'block_id': 'inline label - always visible', 'yield_kg': 'inline label - always visible', });
lyr_Joinedlayer_3.set('fieldLabels', {'fid': 'hidden field', 'block_id': 'no label', 'yield_kg': 'no label', 'block_id_2': 'no label', 'row_from': 'no label', 'row_to': 'no label', 'variety': 'no label', 'clone': 'no label', 'rootstock': 'no label', 'year_planted': 'no label', 'total_vines': 'no label', 'area_ha': 'no label', 'area_acres': 'no label', 'row_spacing': 'no label', 'vine_spacing': 'no label', 'colour': 'no label', });
lyr_blocks_finaljoined_layer_4.set('fieldLabels', {'fid': 'hidden field', 'block_id': 'header label - visible with data', 'yield_kg': 'header label - visible with data', 'block_id_2': 'header label - visible with data', 'row_from': 'header label - visible with data', 'row_to': 'header label - visible with data', 'variety': 'header label - visible with data', 'clone': 'header label - visible with data', 'rootstock': 'header label - visible with data', 'year_planted': 'header label - visible with data', 'total_vines': 'hidden field', 'area_ha': 'hidden field', 'area_acres': 'hidden field', 'row_spacing': 'hidden field', 'vine_spacing': 'hidden field', 'colour': 'hidden field', });
lyr_structures_5.set('fieldLabels', {'fid': 'hidden field', 'name': 'header label - visible with data', });
lyr_land_tenure_6.set('fieldLabels', {'fid': 'hidden field', 'name': 'header label - visible with data', 'tenure_type': 'header label - visible with data', 'owner': 'header label - visible with data', 'area_ha': 'header label - visible with data', });
lyr_irrigationpipes_7.set('fieldLabels', {'fid': 'hidden field', 'pipe_type': 'header label - visible with data', 'diameter_mm': 'header label - visible with data', 'material': 'header label - visible with data', });
lyr_solenoids_8.set('fieldLabels', {'fid': 'hidden field', 'solenoide_id': 'header label - visible with data', 'block_id': 'header label - visible with data', 'zone': 'header label - visible with data', 'valve_size': 'header label - visible with data', });
lyr_dams_9.set('fieldLabels', {'fid': 'hidden field', 'name': 'header label - visible with data', 'capacity': 'header label - visible with data', });
lyr_dams_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});