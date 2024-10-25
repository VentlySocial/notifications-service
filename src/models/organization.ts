import { Model } from "sequelize";
import { Point } from "./point";

export class Organization extends Model {
    public name!: string;
    public uuid!: string;
    public bio?: string;
    public profilePhotoId?: string;
    public profilePhotoBlurhash?: string;
    public cityId!: string;
    public address?: string;
    public location?: Point;
}