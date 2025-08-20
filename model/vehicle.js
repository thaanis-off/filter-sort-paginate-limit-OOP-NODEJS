import { Schema, model } from "mongoose";

const imgUploadSchema = new Schema(
  {
    imageName: {
      type: String,
    },
    imagePath: {
      type: String,
    },
  },
  { _id: true, timestamps: false }
);

const vehicleSchema = new Schema(
  {
    supplierId: {
      type: Schema.ObjectId,
      ref: "supplier",
      required: [true, "Please Select Supplier"],
    },
    transactionNo: {
      type: String,
      required: [true, "Please enter the transaction number!"],
    },
    transactionDate: {
      type: Date,
      required: [true, "Please select a transaction date!"],
    },
    purchaseNo: {
      type: String,
      required: [true, "Please enter the purchase number!"],
    },
    purchaseDate: {
      type: Number,
      required: [true, "Please select purchase date!"],
    },
    staffName: {
      type: String,
      required: [true, "Please enter the staff name!"],
    },
    currency: {
      type: String,
      required: [true, "Please select the currency!"],
    },
    exchangeRate: {
      type: Number,
      required: [true, "Please enter the exchange rate!"],
      min: [0, "Exchange rate cannot be less than 0"],
    },
    kandeNo: {
      type: String,
      unique: true,
      required: [true, "Please enter the kande number!"],
    },
    shuppinNo: {
      type: String,
      required: [true, "Please enter the shipping number!"],
      unique: true,
    },
    chassisNo: {
      type: String,
      required: [true, "Please enter the chassis number!"],
    },
    firstRegistration: {
      type: Date,
      required: [true, "Please enter the first registration date!"],
    },
    CC: {
      type: String,
      required: [true, "please enter cc!"],
    },
    model: {
      type: Schema.ObjectId,
      ref: "vehicleSpecification",
      required: [true, "please select model!"],
    },
    modelNo: {
      type: String,
      // required: [true, "Please enter the model no!"]
    },
    category: {
      type: String,
      required: [true, "Please select the category!"],
    },
    description: {
      type: String,
      required: [true, "Please enter the description!"],
    },
    make: {
      type: Schema.ObjectId,
      ref: "vehicleSpecification",
      required: [true, "please select make!"],
    },
    type: {
      type: String,
      required: [true, "Please select the type!"],
    },
    grade: {
      type: String,
      required: [true, "Please enter the grade!"],
    },
    transmission: {
      type: String,
      required: [true, "Please select the transmission!"],
    },
    door: {
      type: Number,
      min: [0, "Door number cannot be less than 0"],
      max: [20, "Door number cannot exceed 20"],
    },
    seat: {
      type: Number,
      min: [0, "Seat number cannot be less than 0"],
      max: [20, "Seat number cannot exceed 20"],
    },
    fuel: {
      type: String,
      required: [true, "Please select the fuel type!"],
    },
    driven: {
      type: String,
      required: [true, "Please select whether it is right or left hand drive!"],
    },
    milage: {
      type: Number,
      min: [0, "Milage cannot be negative"],
    },
    colour: {
      type: String,
      required: [true, "Please select the colour!"],
    },
    origin: {
      type: String,
      required: [true, "Please select the origin!"],
    },
    vSize: {
      type: Number,
      required: [true, "Please enter the v-size!"],
      min: [0, "v-size cannot be negative"],
    },
    features: {
      type: Array,
      required: [true, "Please enter the features!"],
    },
    locationFrom: {
      type: String,
      required: [true, "Please select the location!"],
    },
    transportTo: {
      type: String,
      required: [true, "Please select the transport location!"],
    },
    arrivalDate: {
      type: Date,
      required: [true, "Please select the arrival date!"],
    },
    transporter: {
      type: Schema.ObjectId,
      ref: "vehicle",
      required: [true, "Please select the transporter!"],
    },
    recycle: {
      type: Boolean,
      required: [true, "Please select whether recyclable or not!"],
    },
    numberPlate: {
      type: Boolean,
      required: [true, "Please select the number plate!"],
    },
    destinationCountry: {
      type: String,
      required: [true, "Please select the destination country!"],
    },
    destinationPort: {
      type: String,
      required: [true, "Please select the destination port!"],
    },
    vehicleStatus: {
      type: Boolean,
      default: true,
    },
    additionalOptions: {
      type: String,
    },
    remarks: {
      type: String,
    },
    noPlateType: {
      type: String,
      required: [true, "Please select the no plate type!"],
    },
    noPlateNo: {
      type: String,
    },
    purchaseAmount: {
      type: Number,
      required: [true, "Please enter the purchase amount!"],
    },
    commisionAmount: {
      type: Number,
      required: [true, "Please enter the commision amount!"],
    },
    otherCharges: {
      type: Number,
      required: [true, "Please enter the other charges amount!"],
    },
    recycleAmount: {
      type: Number,
      required: [true, "Please enter the recycle amount!"],
    },
    plateAmount: {
      type: Number,
      required: [true, "Please enter the other place amount!"],
    },
    tax: {
      type: Number,
      required: [true, "Please enter the tax!"],
    },
    taxAmount: {
      type: Number,
      required: [true, "Please enter the tax amount!"],
    },
    plateClaimedReceived: {
      type: Boolean,
    },
    noPlateRecivedDate: {
      type: Date,
    },
    uploadedImages: [imgUploadSchema],
  },
  { timestamps: true }
);

const Vehicle = model("Vehicle", vehicleSchema);

export default Vehicle;
