function switch_plate_mirror_extrude_1_5_outline_fn(){
    return new CSG.Path2D([[464.3548752,-177.6913385],[447.1820657,-89.344892]]).appendPoint([333.5284647,-89.2056361]).appendPoint([333.5284647,-170.1766713]).appendPoint([306.5656714,-170.1766713]).appendPoint([306.5656714,-174.1725995]).appendPoint([328.1685735,-200.8298337]).appendPoint([464.3548752,-177.6913385]).close().innerToCAG()
.subtract(
    CAG.circle({"center":[376.5911509,-141.5229311],"radius":1.2})
.union(
    CAG.circle({"center":[310.1324783,-173.0327681],"radius":1.2})
).union(
    CAG.circle({"center":[459.6651305,-174.5280658],"radius":1.2})
).union(
    CAG.circle({"center":[444.3187975,-92.957605],"radius":1.2})
).union(
    new CSG.Path2D([[338.4927374,-132.8837246],[352.235518,-130.2123986]]).appendPoint([349.564192,-116.469618]).appendPoint([335.8214114,-119.140944]).appendPoint([338.4927374,-132.8837246]).close().innerToCAG()
).union(
    new CSG.Path2D([[356.571227,-126.3134721],[370.3140076,-123.6421461]]).appendPoint([367.6426816,-109.8993655]).appendPoint([353.899901,-112.5706915]).appendPoint([356.571227,-126.3134721]).close().innerToCAG()
).union(
    new CSG.Path2D([[374.6497165,-119.7432196],[388.3924971,-117.0718936]]).appendPoint([385.7211711,-103.329113]).appendPoint([371.9783905,-106.000439]).appendPoint([374.6497165,-119.7432196]).close().innerToCAG()
).union(
    new CSG.Path2D([[378.2750874,-138.3941361],[392.017868,-135.7228101]]).appendPoint([389.346542,-121.9800295]).appendPoint([375.6037614,-124.6513555]).appendPoint([378.2750874,-138.3941361]).close().innerToCAG()
).union(
    new CSG.Path2D([[393.8730599,-119.0627303],[407.6158405,-116.3914043]]).appendPoint([404.9445145,-102.6486237]).appendPoint([391.2017339,-105.3199497]).appendPoint([393.8730599,-119.0627303]).close().innerToCAG()
).union(
    new CSG.Path2D([[397.4984308,-137.7136467],[411.2412114,-135.0423207]]).appendPoint([408.5698854,-121.2995401]).appendPoint([394.8271048,-123.9708661]).appendPoint([397.4984308,-137.7136467]).close().innerToCAG()
).union(
    new CSG.Path2D([[413.0964034,-118.3822409],[426.839184,-115.7109149]]).appendPoint([424.167858,-101.9681343]).appendPoint([410.4250774,-104.6394603]).appendPoint([413.0964034,-118.3822409]).close().innerToCAG()
).union(
    new CSG.Path2D([[416.7217743,-137.0331574],[430.4645549,-134.3618314]]).appendPoint([427.7932289,-120.6190508]).appendPoint([414.0504483,-123.2903768]).appendPoint([416.7217743,-137.0331574]).close().innerToCAG()
).union(
    new CSG.Path2D([[431.7473199,-114.75687],[445.4901005,-112.085544]]).appendPoint([442.8187745,-98.3427634]).appendPoint([429.0759939,-101.0140894]).appendPoint([431.7473199,-114.75687]).close().innerToCAG()
).union(
    new CSG.Path2D([[435.3726908,-133.4077865],[449.1154714,-130.7364605]]).appendPoint([446.4441454,-116.9936799]).appendPoint([432.7013648,-119.6650059]).appendPoint([435.3726908,-133.4077865]).close().innerToCAG()
).union(
    new CSG.Path2D([[349.3688501,-188.836474],[363.1116307,-186.165148]]).appendPoint([360.4403047,-172.4223674]).appendPoint([346.6975241,-175.0936934]).appendPoint([349.3688501,-188.836474]).close().innerToCAG()
).union(
    new CSG.Path2D([[342.1181083,-151.534641],[355.8608889,-148.863315]]).appendPoint([353.1895629,-135.1205344]).appendPoint([339.4467823,-137.7918604]).appendPoint([342.1181083,-151.534641]).close().innerToCAG()
).union(
    new CSG.Path2D([[345.7434792,-170.1855575],[359.4862598,-167.5142315]]).appendPoint([356.8149338,-153.7714509]).appendPoint([343.0721532,-156.4427769]).appendPoint([345.7434792,-170.1855575]).close().innerToCAG()
).union(
    new CSG.Path2D([[360.1965979,-144.9643886],[373.9393785,-142.2930626]]).appendPoint([371.2680525,-128.550282]).appendPoint([357.5252719,-131.221608]).appendPoint([360.1965979,-144.9643886]).close().innerToCAG()
).union(
    new CSG.Path2D([[363.8219688,-163.615305],[377.5647494,-160.943979]]).appendPoint([374.8934234,-147.2011984]).appendPoint([361.1506428,-149.8725244]).appendPoint([363.8219688,-163.615305]).close().innerToCAG()
).union(
    new CSG.Path2D([[367.4473397,-182.2662215],[381.1901203,-179.5948955]]).appendPoint([378.5187943,-165.8521149]).appendPoint([364.7760137,-168.5234409]).appendPoint([367.4473397,-182.2662215]).close().innerToCAG()
).union(
    new CSG.Path2D([[381.9004583,-157.0450526],[395.6432389,-154.3737266]]).appendPoint([392.9719129,-140.630946]).appendPoint([379.2291323,-143.302272]).appendPoint([381.9004583,-157.0450526]).close().innerToCAG()
).union(
    new CSG.Path2D([[385.5258292,-175.695969],[399.2686098,-173.024643]]).appendPoint([396.5972838,-159.2818624]).appendPoint([382.8545032,-161.9531884]).appendPoint([385.5258292,-175.695969]).close().innerToCAG()
).union(
    new CSG.Path2D([[401.1238017,-156.3645632],[414.8665823,-153.6932372]]).appendPoint([412.1952563,-139.9504566]).appendPoint([398.4524757,-142.6217826]).appendPoint([401.1238017,-156.3645632]).close().innerToCAG()
).union(
    new CSG.Path2D([[404.7491727,-175.0154797],[418.4919533,-172.3441537]]).appendPoint([415.8206273,-158.6013731]).appendPoint([402.0778467,-161.2726991]).appendPoint([404.7491727,-175.0154797]).close().innerToCAG()
).union(
    new CSG.Path2D([[420.3471452,-155.6840739],[434.0899258,-153.0127479]]).appendPoint([431.4185998,-139.2699673]).appendPoint([417.6758192,-141.9412933]).appendPoint([420.3471452,-155.6840739]).close().innerToCAG()
).union(
    new CSG.Path2D([[423.9725161,-174.3349903],[437.7152967,-171.6636643]]).appendPoint([435.0439707,-157.9208837]).appendPoint([421.3011901,-160.5922097]).appendPoint([423.9725161,-174.3349903]).close().innerToCAG()
).union(
    new CSG.Path2D([[438.9980617,-152.058703],[452.7408423,-149.387377]]).appendPoint([450.0695163,-135.6445964]).appendPoint([436.3267357,-138.3159224]).appendPoint([438.9980617,-152.058703]).close().innerToCAG()
).union(
    new CSG.Path2D([[442.6234326,-170.7096194],[456.3662132,-168.0382934]]).appendPoint([453.6948872,-154.2955128]).appendPoint([439.9521066,-156.9668388]).appendPoint([442.6234326,-170.7096194]).close().innerToCAG()
).union(
    new CSG.Path2D([[330.4277145,-194.8384832],[343.7425058,-190.5122453]]).appendPoint([339.4162679,-177.197454]).appendPoint([326.1014766,-181.5236919]).appendPoint([330.4277145,-194.8384832]).close().innerToCAG()
)).extrude({ offset: [0, 0, 1.5] });
}




                function switch_plate_mirror_case_fn() {
                    

                // creating part 0 of case switch_plate_mirror
                let switch_plate_mirror__part_0 = switch_plate_mirror_extrude_1_5_outline_fn();

                // make sure that rotations are relative
                let switch_plate_mirror__part_0_bounds = switch_plate_mirror__part_0.getBounds();
                let switch_plate_mirror__part_0_x = switch_plate_mirror__part_0_bounds[0].x + (switch_plate_mirror__part_0_bounds[1].x - switch_plate_mirror__part_0_bounds[0].x) / 2
                let switch_plate_mirror__part_0_y = switch_plate_mirror__part_0_bounds[0].y + (switch_plate_mirror__part_0_bounds[1].y - switch_plate_mirror__part_0_bounds[0].y) / 2
                switch_plate_mirror__part_0 = translate([-switch_plate_mirror__part_0_x, -switch_plate_mirror__part_0_y, 0], switch_plate_mirror__part_0);
                switch_plate_mirror__part_0 = rotate([0,0,0], switch_plate_mirror__part_0);
                switch_plate_mirror__part_0 = translate([switch_plate_mirror__part_0_x, switch_plate_mirror__part_0_y, 0], switch_plate_mirror__part_0);

                switch_plate_mirror__part_0 = translate([0,0,0], switch_plate_mirror__part_0);
                let result = switch_plate_mirror__part_0;
                
            
                    return result;
                }
            
            
        
            function main() {
                return switch_plate_mirror_case_fn();
            }

        