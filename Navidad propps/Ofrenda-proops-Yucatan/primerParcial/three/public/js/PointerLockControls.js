import {
	Euler,
	EventDispatcher,
	Vector3
} from './three.module.js';

const _changeEvent = { type: 'change' };
const _lockEvent = { type: 'lock' };
const _unlockEvent = { type: 'unlock' };

const _euler = new Euler( 0, 0, 0, 'YXZ' );
const _vector = new Vector3();

const _PI_2 = Math.PI / 2;

class PointerLockControls extends EventDispatcher {

	constructor( camera, domElement ) {

		super();

		this.camera = camera;
		this.domElement = domElement;

		this.isLocked = false;

		// Set to false to disable this control
		this.enabled = true;

		// Sensitivity factor for mouse rotation
		this.pointerSpeed = 1.0;

		// Angle limit: 0 is straight up, Math.PI is straight down
		this.minPolarAngle = 0; // radians
		this.maxPolarAngle = Math.PI; // radians

		const scope = this;

		function onMouseMove( event ) {

			if ( scope.enabled === false || scope.isLocked === false ) return;

			const movementX = event.movementX || event.mozMovementX || event.webkitMovementX || 0;
			const movementY = event.movementY || event.mozMovementY || event.webkitMovementY || 0;

			_euler.setFromQuaternion( scope.camera.quaternion );

			_euler.y -= movementX * 0.002 * scope.pointerSpeed;
			_euler.x -= movementY * 0.002 * scope.pointerSpeed;

			_euler.x = Math.max( _PI_2 - scope.maxPolarAngle, Math.min( _PI_2 - scope.minPolarAngle, _euler.x ) );

			scope.camera.quaternion.setFromEuler( _euler );

			scope.dispatchEvent( _changeEvent );

		}

		function onPointerlockChange() {

			if ( scope.domElement.ownerDocument.pointerLockElement === scope.domElement ) {

				scope.dispatchEvent( _lockEvent );
				scope.isLocked = true;

			} else {

				scope.dispatchEvent( _unlockEvent );
				scope.isLocked = false;

			}

		}

		function onPointerlockError() {

			console.error( 'PointerLockControls: Unable to use Pointer Lock API.' );

		}

		this.connect = function () {

			if ( scope.domElement ) {

				scope.domElement.ownerDocument.addEventListener( 'mousemove', onMouseMove );
				scope.domElement.ownerDocument.addEventListener( 'pointerlockchange', onPointerlockChange );
				scope.domElement.ownerDocument.addEventListener( 'pointerlockerror', onPointerlockError );

			}

		};

		this.disconnect = function () {

			if ( scope.domElement ) {

				scope.domElement.ownerDocument.removeEventListener( 'mousemove', onMouseMove );
				scope.domElement.ownerDocument.removeEventListener( 'pointerlockchange', onPointerlockChange );
				scope.domElement.ownerDocument.removeEventListener( 'pointerlockerror', onPointerlockError );

			}

		};

		this.dispose = function () {

			this.disconnect();

		};

		this.getObject = function () {

			return this.camera;

		};

		this.getDirection = function ( v ) {

			return v.set( 0, 0, - 1 ).applyQuaternion( scope.camera.quaternion );

		};

		this.moveForward = function ( distance ) {

			if ( scope.enabled === false ) return;

			_vector.setFromQuaternion( scope.camera.quaternion );
			_vector.y = 0;
			if ( _vector.lengthSq() > 0 ) {

				_vector.normalize();
				scope.camera.position.addScaledVector( _vector, distance );

			}

		};

		this.moveRight = function ( distance ) {

			if ( scope.enabled === false ) return;

			_vector.setFromQuaternion( scope.camera.quaternion );
			_vector.y = 0;
			if ( _vector.lengthSq() > 0 ) {

				_vector.normalize();
				_vector.crossVectors( _vector, scope.camera.up );
				scope.camera.position.addScaledVector( _vector, distance );

			}

		};

		this.lock = function () {

			if ( scope.enabled === false || ! scope.domElement ) return;

			scope.domElement.requestPointerLock();

		};

		this.unlock = function () {

			if ( scope.domElement ) {

				scope.domElement.ownerDocument.exitPointerLock();

			}

		};

		this.connect();

	}

}

export { PointerLockControls };