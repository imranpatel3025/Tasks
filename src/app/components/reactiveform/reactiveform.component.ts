import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomRegex } from 'src/app/validators/validators';

@Component({
  selector: 'app-reactiveform',
  templateUrl: './reactiveform.component.html',
  styleUrls: ['./reactiveform.component.scss']
})
export class ReactiveformComponent implements OnInit {

  studentForm!: FormGroup
  constructor() { }
  showPasswordToolTip: boolean = false
  gendersArr: Array<string> = ['Male', 'Female', 'Other']

  countriesArr: string[] = [
    'India',
    'United States',
    'United Kingdom',
    'Canada',
    'Australia',
    'New Zealand',
    'Germany',
    'France',
    'Italy',
    'Spain',
    'Japan',
    'China',
    'Russia',
    'Brazil',
    'South Africa',
    'Pakistan',
    'Bangladesh',
    'Nepal',
    'Sri Lanka',
    'United Arab Emirates',
    'Saudi Arabia',
    'Singapore',
    'Malaysia',
    'Indonesia',
    'Thailand',
    'Afghanistan',
    'Turkey',
    'Switzerland',
    'Netherlands',
    'Sweden',
    'Norway',
    'Denmark',
    'Ireland',
    'Mexico',
    'Argentina',
    'Egypt',
    'Nigeria',
    'Kenya',
    'South Korea',
    'Vietnam'
  ];
  ngOnInit(): void {
    this.createForm()
    this.currentAddress()
    this.permenentAddress()
    this.addSkill()
    this.addformGroup()
    this.passwordHandler()
    this.confirmPassHandler()
  }

  createForm() {
    this.studentForm = new FormGroup({
      firstName: new FormControl(null, [Validators.required]),
      lastName: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required, Validators.pattern(CustomRegex.email)]),
      gender: new FormControl('Male'),
      address: new FormGroup({
        current: new FormGroup({
          country: new FormControl('India'),
          state: new FormControl(null, Validators.required),
          city: new FormControl(null, Validators.required),
          pincode: new FormControl(null, Validators.required)
        }),
        permenent: new FormGroup({
          country: new FormControl(null, Validators.required),
          state: new FormControl(null, Validators.required),
          city: new FormControl(null, Validators.required),
          pincode: new FormControl(null, Validators.required)
        })
      }),
      skills: new FormArray([]),

      dependents: new FormArray([]),
      isAddressSame: new FormControl({ value: false, disabled: true }),
      password: new FormControl(null, [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&]{8}$/)]),
      confirmPassword: new FormControl({value: null, disabled: true}, Validators.required)

    })
  }

  get addDependents() {
    return new FormGroup({
      name: new FormControl(null, Validators.required),
      relation: new FormControl(null, Validators.required),
      moNumber: new FormControl(null, Validators.required),
      
    })

  }

  get passValue(){
    return this.studentForm.get('password')?.value
  }

  get uppercase(){
    return /[A-Z]/.test(this.passValue)
  }

  get lowerCase(){
    return /[a-z]/.test(this.passValue)
  }

  get number(){
    return /[0-9]/.test(this.passValue)
  }
  get specialChar(){
    return /[^A-Za-z0-9]/.test(this.passValue)
  }

  get hasLength(){
    return this.passValue.length === 8;
  }


  addformGroup() {
    if (this.dependents.valid) {
      this.dependents.push(this.addDependents)
    }
  }

  get dependents() {
    return this.studentForm.get('dependents') as FormArray
  }

  get controls() {
    return this.studentForm.controls
  }


  get skillsArr() {
    return this.studentForm.get('skills') as FormArray
  }

  currentAddress() {
    const currentAddress = this.studentForm.get('address')?.get('current')
    const isAddressSame = this.studentForm.get('isAddressSame')

    currentAddress?.valueChanges
      .subscribe(() => {
        if (currentAddress.valid) {
          isAddressSame?.enable()
        } else {
          isAddressSame?.disable()
          isAddressSame?.reset()

        }
      })

  }

  permenentAddress() {
    const currentAddress = this.studentForm.get('address')?.get('current')
    const isAddressSame = this.studentForm.get('isAddressSame')
    const permenentAddress = this.studentForm.get('address')?.get('permenent')

    isAddressSame?.valueChanges
      .subscribe(res => {
        if (res) {
          permenentAddress?.patchValue(currentAddress?.value)
          permenentAddress?.disable()
        } else {
          permenentAddress?.reset()
          permenentAddress?.enable()
        }
      })

  }

  addSkill() {
    if (this.skillsArr.valid) {
      let inputControl = new FormControl(null, Validators.required)
      this.skillsArr.push(inputControl)
    }
  }

  passwordHandler(){
    const password = this.studentForm.get('password');
    const confirmPassword = this.studentForm.get('confirmPassword')

    password?.valueChanges
    .subscribe(res => {
      if(password.valid){
        confirmPassword?.enable()
      }else{
        confirmPassword?.disable();
        confirmPassword?.reset();
      }
    })
  }


  confirmPassHandler(){
    const password = this.studentForm.get('password');
    const confirmPassword = this.studentForm.get('confirmPassword')


    confirmPassword?.valueChanges
    .subscribe(confirmPassValue => {
      if(confirmPassValue === password?.value){
        confirmPassword.setErrors(null)
      }else{
        confirmPassword.setErrors({
          passwordMismatch: 'Password and Confirm Password must be same.'
        })
      }
    })
  }

  onRemoveDep(i: number) {
    this.dependents.removeAt(i)
  }
  onRemoveSkill(i: number) {
    this.skillsArr.removeAt(i)
  }


  onSubmitStd() {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();

    }
    console.log(this.studentForm);
    console.log(this.studentForm.value);

  }




}
