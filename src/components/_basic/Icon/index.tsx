import React from "react";
import dynamic from "next/dynamic";

const Attachment = dynamic<{ className?: string }>(() => import("./icons/attachment.svg"));
const GooglePlay = dynamic<{ className?: string }>(() => import("./icons/googlePlayer.svg"));
const AppStore = dynamic<{ className?: string }>(() => import("./icons/appStore.svg"));
const Shipping = dynamic<{ className?: string }>(() => import("./icons/shipping.svg"));
const Payment = dynamic<{ className?: string }>(() => import("./icons/payment.svg"));
const Hamburg = dynamic<{ className?: string }>(() => import("./icons/hamburg.svg"));
const ArrowDown = dynamic<{ className?: string }>(() => import("./icons/arrowDown.svg"));
const Camera = dynamic<{ className?: string }>(() => import("./icons/camera.svg"));
const Chat = dynamic<{ className?: string }>(() => import("./icons/chat.svg"));
const Check = dynamic<{ className?: string }>(() => import("./icons/check.svg"));
const Verified = dynamic<{ className?: string }>(() => import("./icons/verified.svg"));
const Delete = dynamic<{ className?: string }>(() => import("./icons/delete.svg"));
const ChevronRight = dynamic<{ className?: string }>(() => import("./icons/chevronRight.svg"));
const ChevronLeft = dynamic<{ className?: string }>(() => import("./icons/chevronLeft.svg"));
const Pencil = dynamic<{ className?: string }>(() => import("./icons/pencil.svg"));
const PencilBlack = dynamic<{ className?: string }>(() => import("./icons/pencil_black.svg"));
const Setting = dynamic<{ className?: string }>(() => import("./icons/setting.svg"));
const Message = dynamic<{ className?: string }>(() => import("./icons/message.svg"));
const MessageCheck = dynamic<{ className?: string }>(() => import("./icons/messageCheck.svg"));
const User = dynamic<{ className?: string }>(() => import("./icons/user.svg"));
const User_Black = dynamic<{ className?: string }>(() => import("./icons/user_black.svg"));
const Users = dynamic<{ className?: string }>(() => import("./icons/users.svg"));
const Notification = dynamic<{ className?: string }>(() => import("./icons/notification.svg"));
const Question = dynamic<{ className?: string }>(() => import("./icons/question.svg"));
const Dollar = dynamic<{ className?: string }>(() => import("./icons/dollar.svg"));
const Visa = dynamic<{ className?: string }>(() => import("./icons/visa.svg"));
const ContactMessage = dynamic<{ className?: string }>(() => import("./icons/contactMessage.svg"));
const Phone = dynamic<{ className?: string }>(() => import("./icons/phone.svg"));
const PhoneOutline = dynamic<{ className?: string }>(() => import("./icons/phone_outline.svg"));
const Loading = dynamic<{ className?: string }>(() => import("./icons/loading.svg"));
const PhoneOutlineGreen = dynamic<{ className?: string }>(() => import("./icons/phone_outline_green.svg"));
const Delivery = dynamic<{ className?: string }>(() => import("./icons/delivery.svg"));
const Delivered = dynamic<{ className?: string }>(() => import("./icons/delivered.svg"));
const Calendar = dynamic<{ className?: string }>(() => import("./icons/calendar.svg"));
const Map = dynamic<{ className?: string }>(() => import("./icons/map.svg"));
const RoundInfo = dynamic<{ className?: string }>(() => import("./icons/roundInfo.svg"));
const RoundErrorInfo = dynamic<{ className?: string }>(() => import("./icons/roundErrorInfo.svg"));
const Close = dynamic<{ className?: string }>(() => import("./icons/close.svg"));
const Plus = dynamic<{ className?: string }>(() => import("./icons/plus.svg"));
const Armex = dynamic<{ className?: string }>(() => import("./icons/cards/amex.svg"));
const Diners = dynamic<{ className?: string }>(() => import("./icons/cards/diners.svg"));
const Eftpos = dynamic<{ className?: string }>(() => import("./icons/cards/eftpos.svg"));
const Jcb = dynamic<{ className?: string }>(() => import("./icons/cards/jcb.svg"));
const MailReception = dynamic<{ className?: string }>(() => import("./icons/mail-reception.svg"));
const MasterCard = dynamic<{ className?: string }>(() => import("./icons/cards/mastercard.svg"));
const UnionPay = dynamic<{ className?: string }>(() => import("./icons/cards/unionpay.svg"));
const UnknownCard = dynamic<{ className?: string }>(() => import("./icons/cards/creditcard.svg"));
const Clock = dynamic<{ className?: string }>(() => import("./icons/clock.svg"));
const phoneMessage = dynamic<{ className?: string }>(() => import("./icons/phone-message.svg"));
const Scan = dynamic<{ className?: string }>(() => import("./icons/scan.svg"));
const Shipment = dynamic<{ className?: string }>(() => import("./icons/shipment.svg"));
const DropOff = dynamic<{ className?: string }>(() => import("./icons/dropOff.svg"));
const PickUp = dynamic<{ className?: string }>(() => import("./icons/pickUp.svg"));
const Send = dynamic<{ className?: string }>(() => import("./icons/send.svg"));
const SpeedTransport = dynamic<{ className?: string }>(() => import("./icons/speedTransport.svg"));
const WhiteGlove = dynamic<{ className?: string }>(() => import("./icons/whiteGlove.svg"));
const CalendarPick = dynamic<{ className?: string }>(() => import("./icons/calendarPick.svg"));
const ArrowLeft = dynamic<{ className?: string }>(() => import("./icons/arrowLeft.svg"));
const ArrowRight = dynamic<{ className?: string }>(() => import("./icons/arrowRight.svg"));
const Share = dynamic<{ className?: string }>(() => import("./icons/share.svg"));
const Support = dynamic<{ className?: string }>(() => import("./icons/support.svg"));
const Logout = dynamic<{ className?: string }>(() => import("./icons/logout.svg"));
const ArrowLeftRight = dynamic<{ className?: string }>(() => import("./icons/arrowLeftRight.svg"));
const List = dynamic<{ className?: string }>(() => import("./icons/listBtn.svg"));
const MultiPack = dynamic<{ className?: string }>(() => import("./icons/multiPack.svg"));
const Network = dynamic<{ className?: string }>(() => import("./icons/network.svg"));
const Route = dynamic<{ className?: string }>(() => import("./icons/route.svg"));
const Search = dynamic<{ className?: string }>(() => import("./icons/search.svg"));
const PayoutMethod = dynamic<{ className?: string }>(() => import("./icons/payoutMethod.svg"));
const PayRoll = dynamic<{ className?: string }>(() => import("./icons/payroll.svg"));
const Book = dynamic<{ className?: string }>(() => import("./icons/book.svg"));
const DriverShipment = dynamic<{ className?: string }>(() => import("./icons/driverShipment.svg"));
const Lock = dynamic<{ className?: string }>(() => import("./icons/lock.svg"));
const Inbox = dynamic<{ className?: string }>(() => import("./icons/Inbox.svg"));
const LockSeconday = dynamic<{ className?: string }>(() => import("./icons/lockPrimary.svg"));
const Video = dynamic<{ className?: string }>(() => import("./icons/video.svg"));
const Help = dynamic<{ className?: string }>(() => import("./icons/help.svg"));
const AllowLeftReply = dynamic<{ className?: string }>(() => import("./icons/allow-left-reply.svg"));
const FaceSatisfied = dynamic<{ className?: string }>(() => import("./icons/faceSatisfied.svg"));
const FaceNormal = dynamic<{ className?: string }>(() => import("./icons/faceNormal.svg"));

export type IconType =
  | "GooglePlay"
  | "Loading"
  | "AllowLeftReply"
  | "Help"
  | "Attachment"
  | "AppStore"
  | "Shipping"
  | "Payment"
  | "Hamburg"
  | "ArrowDown"
  | "FaceSatisfied"
  | "FaceNormal"
  | "Camera"
  | "Chat"
  | "Check"
  | "Inbox"
  | "Delete"
  | "ChevronRight"
  | "ChevronLeft"
  | "Pencil"
  | "PencilBlack"
  | "Setting"
  | "Message"
  | "phoneMessage"
  | "MailReception"
  | "MessageCheck"
  | "Notification"
  | "User"
  | "Users"
  | "User_Black"
  | "Question"
  | "Dollar"
  | "Phone"
  | "PhoneOutline"
  | "PhoneOutlineGreen"
  | "ContactMessage"
  | "Visa"
  | "Delivery"
  | "Delivered"
  | "Calendar"
  | "Map"
  | "RoundInfo"
  | "RoundErrorInfo"
  | "Close"
  | "Plus"
  | "Phone"
  | "Armex"
  | "Diners"
  | "Eftpos"
  | "Jcb"
  | "MasterCard"
  | "UnionPay"
  | "UnknownCard"
  | "Scan"
  | "Shipment"
  | "Clock"
  | "Video"
  | "DropOff"
  | "PickUp"
  | "Send"
  | "SpeedTransport"
  | "WhiteGlove"
  | "ArrowLeft"
  | "ArrowRight"
  | "Share"
  | "Support"
  | "Logout"
  | "CalendarPick"
  | "ArrowLeftRight"
  | "List"
  | "MultiPack"
  | "Network"
  | "Route"
  | "Search"
  | "PayoutMethod"
  | "PayRoll"
  | "Verified"
  | "Book"
  | "DriverShipment"
  | "LockSeconday"
  | "Lock";

type IconProps = {
  name: IconType | undefined;
  className?: string;
};

const Icon: React.FC<IconProps> = ({ name, className }) => {
  if (!name) {
    return null;
  }

  const icons = {
    Attachment,
    GooglePlay,
    AppStore,
    Shipping,
    Payment,
    Hamburg,
    Loading,
    Inbox,
    ArrowDown,
    Chat,
    Check,
    Delete,
    FaceSatisfied,
    FaceNormal,
    AllowLeftReply,
    ChevronRight,
    ChevronLeft,
    Pencil,
    PencilBlack,
    Setting,
    Message,
    phoneMessage,
    MailReception,
    MessageCheck,
    User,
    Users,
    User_Black,
    Notification,
    Question,
    Dollar,
    Visa,
    Phone,
    PhoneOutline,
    PhoneOutlineGreen,
    Delivery,
    Delivered,
    Calendar,
    ContactMessage,
    Map,
    RoundErrorInfo,
    RoundInfo,
    Close,
    Plus,
    Armex,
    Diners,
    Eftpos,
    Jcb,
    MasterCard,
    UnionPay,
    UnknownCard,
    Clock,
    Video,
    Scan,
    Shipment,
    DropOff,
    PickUp,
    Send,
    SpeedTransport,
    WhiteGlove,
    CalendarPick,
    ArrowLeft,
    ArrowRight,
    Share,
    Support,
    Logout,
    ArrowLeftRight,
    List,
    MultiPack,
    Network,
    Route,
    Search,
    PayoutMethod,
    PayRoll,
    Book,
    Verified,
    DriverShipment,
    Camera,
    Lock,
    LockSeconday,
    Help,
  };

  const CurrentIcon = icons[name];

  return <CurrentIcon className={className} />;
};

export default Icon;
