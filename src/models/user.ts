import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 30,
    },
    about: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 200,
    },
    avatar: {
      type: String,
      required: true,
    // minlength: 2
    },
  },
  { versionKey: false },
);
// Описываем модель. Первый параметр - имя коллекции БД, второй - схема данных
export default mongoose.model('user', userSchema);
