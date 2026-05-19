<template>
  <div class="form-card">
    <h2>Регистрация</h2>
    
    <form @submit.prevent="onSubmit">
      <div class="form-group">
        <label for="email">Email</label>
        <input
          id="email"
          type="text"
          placeholder="example@mail.com"
          :class="getInputClass(emailMeta)"
          @input="onEmailInput"
          @blur="emailBlur"
          :value="email"
        />
      </div>

      <div class="form-group">
        <label for="password">Пароль</label>
        <div class="password-layout">
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            autocomplete="new-password"
            :class="getInputClass(passwordMeta)"
            @input="onPasswordInput"
            @blur="passwordBlur"
            :value="password"
          />
          
          <ul class="criteria-list">
            <li :class="passwordCriteria.length ? 'valid' : 'invalid'">
              → Длина не менее 8
            </li>
            <li :class="passwordCriteria.digits ? 'valid' : 'invalid'">
              → Цифры
            </li>
            <li :class="passwordCriteria.lowercase ? 'valid' : 'invalid'">
              → Буквы нижнего регистра
            </li>
            <li :class="passwordCriteria.uppercase ? 'valid' : 'invalid'">
              → Буквы верхнего регистра
            </li>
            <li :class="passwordCriteria.specials ? 'valid' : 'invalid'">
              → Спецсимволы
            </li>
          </ul>
        </div>
      </div>

      <div class="form-group checkbox-group">
        <label>
          <input type="checkbox" v-model="agree" />
          <span>I agree with license agreement.</span>
        </label>
      </div>

      <button type="submit" :disabled="!isFormValid">
        Зарегистрироваться
      </button>
    </form>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useField, useForm } from 'vee-validate'
import * as yup from 'yup'

const schema = yup.object({
  email: yup
    .string()
    .required()
    .email(),
  password: yup
    .string()
    .required()
    .min(8)
    .matches(/[0-9]/)
    .matches(/[a-z]/)
    .matches(/[A-Z]/)
    .matches(/[^a-zA-Z0-9]/),
  agree: yup
    .boolean()
    .oneOf([true])
})

const { meta: formMeta } = useForm({
  validationSchema: schema,
  initialValues: {
    email: '',
    password: '',
    agree: false
  }
})

const { value: email, meta: emailMeta, handleChange: handleEmailChange, handleBlur: emailBlur } = useField('email')
const { value: password, meta: passwordMeta, handleChange: handlePasswordChange, handleBlur: passwordBlur } = useField('password')
const { value: agree } = useField('agree')

const onEmailInput = (e) => {
  handleEmailChange(e, true)
}

const onPasswordInput = (e) => {
  handlePasswordChange(e, true)
}

const passwordCriteria = computed(() => {
  const pwd = password.value || ''
  return {
    length: pwd.length >= 8,
    digits: /[0-9]/.test(pwd),
    lowercase: /[a-z]/.test(pwd),
    uppercase: /[A-Z]/.test(pwd),
    specials: /[^a-zA-Z0-9]/.test(pwd)
  }
})

const isFormValid = computed(() => {
  return formMeta.value.valid && agree.value === true
})

const getInputClass = (fieldMeta) => {
  if (!fieldMeta.touched && !fieldMeta.dirty) return ''
  return fieldMeta.valid ? 'is-valid' : 'is-invalid'
}

const onSubmit = () => {
  if (isFormValid.value) {
    alert('Регистрация успешно пройдена!')
  }
}
</script>

<style scoped>
.form-card {
  background: #ffffff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

h2 {
  margin-top: 0;
  margin-bottom: 20px;
  color: #333;
  text-align: center;
}

.form-group {
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
}

label {
  font-weight: bold;
  margin-bottom: 6px;
  color: #555;
}

input[type="text"],
input[type="password"] {
  padding: 10px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  width: 100%;
  box-sizing: border-box;
}

input[type="password"]::-ms-reveal,
input[type="password"]::-ms-clear {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
}

.is-invalid {
  border-color: #e74c3c !important;
  box-shadow: 0 0 4px rgba(231, 76, 60, 0.2);
}

.is-valid {
  border-color: #2ecc71 !important;
  box-shadow: 0 0 4px rgba(46, 204, 113, 0.2);
}

.password-layout {
  display: flex;
  gap: 15px;
  align-items: stretch;
}

.password-layout input {
  flex: 1;
  align-self: flex-start;
}

.criteria-list {
  list-style: none;
  padding: 8px;
  margin: 0;
  font-size: 13px;
  flex: 1;
  background: #fafafa;
  border-radius: 4px;
  border: 1px solid #eee;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.criteria-list li {
  margin-bottom: 4px;
}

.criteria-list li:last-child {
  margin-bottom: 0;
}

.criteria-list .valid {
  color: #2ecc71;
}

.criteria-list .invalid {
  color: #e74c3c;
}

.checkbox-group label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: normal;
  cursor: pointer;
}

.checkbox-group input {
  width: 16px;
  height: 16px;
}

button {
  width: 100%;
  padding: 12px;
  font-size: 16px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.2s;
}

button:hover:not(:disabled) {
  background-color: #2980b9;
}

button:disabled {
  background-color: #bdc3c7;
  cursor: not-allowed;
}
</style>