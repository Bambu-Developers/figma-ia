import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { BgLines } from './bg-lines';

@Component({
  selector: 'app-auth-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, BgLines],
  templateUrl: './auth-layout.html',
})
class AuthLayout {}

export default AuthLayout;
