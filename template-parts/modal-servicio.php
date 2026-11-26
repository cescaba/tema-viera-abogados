<?php
/**
 * Popup de detalle de servicio (modal desktop / bottom sheet móvil).
 *
 * $args['servicios'] = array(
 *   array( 'titulo' => '', 'descripcion' => '', 'detalles' => array( '', '' ) ),
 * )
 */

$servicios_popup = isset( $args['servicios'] ) && is_array( $args['servicios'] ) ? $args['servicios'] : array();
?>
<div class="modal-servicio-overlay" id="modal-servicio-overlay" aria-hidden="true">
	<div class="modal-servicio" role="dialog" aria-modal="true" aria-labelledby="modal-servicio-titulo">

		<div class="modal-servicio-cuerpo">
			<div class="modal-servicio-encabezado">
				<span class="modal-servicio-eyebrow"><?php echo esc_html( tema_viera_t( 'NUESTROS SERVICIOS' ) ); ?></span>
				<button type="button" class="modal-servicio-cerrar" id="modal-servicio-cerrar" aria-label="<?php echo esc_attr( tema_viera_t( 'Cerrar' ) ); ?>">
					<span></span>
					<span></span>
				</button>
			</div>

			<h3 class="modal-servicio-titulo" id="modal-servicio-titulo"></h3>
			<p class="modal-servicio-descripcion" id="modal-servicio-descripcion"></p>

			<div class="modal-servicio-divisor"></div>

			<span class="modal-servicio-subtitulo"><?php echo esc_html( tema_viera_t( 'LO QUE INCLUYE' ) ); ?></span>

			<ul class="modal-servicio-lista" id="modal-servicio-lista"></ul>
		</div>

		<div class="modal-servicio-pie">
			<span class="modal-servicio-pie-texto"><?php echo esc_html( tema_viera_t( '¿Necesitas asesoría en este servicio?' ) ); ?></span>
			<a href="#agendar-cita" class="modal-servicio-agenda" id="modal-servicio-agenda">
				<span class="modal-servicio-agenda-label"><?php echo esc_html( tema_viera_t( 'AGENDA UNA CITA' ) ); ?></span>
				<span class="modal-servicio-agenda-icono" aria-hidden="true">&rarr;</span>
			</a>
		</div>

		<div class="modal-servicio-acento"></div>
	</div>
</div>

<script type="application/json" id="tema-viera-servicios-data"><?php echo wp_json_encode( $servicios_popup ); ?></script>
