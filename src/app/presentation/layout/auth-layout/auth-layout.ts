import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BgLines } from './bg-lines';

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet, BgLines],
  templateUrl: './auth-layout.html',
  styleUrl: './auth-layout.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class AuthLayout {}

export default AuthLayout;
